const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const ROOM_ID = "mafia-room";
const members = new Map(); // socketId -> { role, displayName }

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  socket.on("join_room", ({ role }) => {
    // Guard: ignore if this socket already joined
    if (members.has(socket.id)) return;

    const displayName = role === "mafia" ? "Mafia" : "Civilian";
    members.set(socket.id, { role, displayName });
    socket.join(ROOM_ID);

    // Broadcast updated member list
    const memberList = Array.from(members.values()).map((m) => m.displayName);
    io.to(ROOM_ID).emit("members_update", memberList);

    // Notify room
    io.to(ROOM_ID).emit("system_message", {
      text: `${displayName} joined the room`,
      timestamp: Date.now(),
    });
  });

  socket.on("send_message", ({ text }) => {
    const member = members.get(socket.id);
    if (!member || !text.trim()) return;

    io.to(ROOM_ID).emit("receive_message", {
      sender: member.displayName,
      role: member.role,
      text: text.trim(),
      timestamp: Date.now(),
    });
  });

  socket.on("leave_room", () => {
    handleLeave(socket);
  });

  socket.on("disconnect", () => {
    handleLeave(socket);
  });

  function handleLeave(socket) {
    const member = members.get(socket.id);
    if (!member) return;
    members.delete(socket.id);
    socket.leave(ROOM_ID);

    const memberList = Array.from(members.values()).map((m) => m.displayName);
    io.to(ROOM_ID).emit("members_update", memberList);
    io.to(ROOM_ID).emit("system_message", {
      text: `${member.displayName} left the room`,
      timestamp: Date.now(),
    });
  }
});

app.get("/health", (_, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
