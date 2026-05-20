"use client";
import { useEffect, useRef, useState } from "react";

export default function ChatRoom({ role, socket, onExit }) {
  const [messages, setMessages] = useState([]);
  const [members, setMembers] = useState([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.emit("join_room", { role });

    socket.on("receive_message", (msg) => {
      setMessages((prev) => [...prev, { ...msg, type: "message" }]);
    });

    socket.on("system_message", (msg) => {
      setMessages((prev) => [...prev, { ...msg, type: "system" }]);
    });

    socket.on("members_update", (list) => {
      setMembers(list);
    });

    return () => {
      socket.off("receive_message");
      socket.off("system_message");
      socket.off("members_update");
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    socket.emit("send_message", { text });
    setInput("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleExit = () => {
    socket.emit("leave_room");
    onExit();
  };

  const formatTime = (ts) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const mafiaCount = members.filter((m) => m === "Mafia").length;
  const civilianCount = members.filter((m) => m === "Civilian").length;

  return (
    <div
      className="h-screen flex flex-col relative"
      style={{ background: "#040d1a" }}
    >
      {/* Background glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 40% at 50% 0%, rgba(14,31,56,0.6) 0%, transparent 60%)",
        }}
      />

      {/* Top Bar */}
      <div
        className="glass flex-shrink-0 relative z-10"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-center px-4 py-3 gap-3">
          {/* Exit */}
          <button
            onClick={handleExit}
            className="glass-light flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-display font-semibold tracking-wide transition-all duration-200 hover:bg-red-500/10 hover:border-red-500/30 flex-shrink-0"
            style={{
              color: "rgba(255,255,255,0.5)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            ← Exit
          </button>

          {/* Title */}
          <div className="flex-1 text-center">
            <h2
              className="font-display font-bold text-sm tracking-[0.15em] uppercase"
              style={{
                background: "linear-gradient(135deg, #e8edf5 0%, #7fa8d4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Dark Room
            </h2>
            <div className="flex items-center justify-center gap-1 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span
                className="font-body text-xs"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {members.length} online
              </span>
            </div>
          </div>

          {/* Role badge */}
          <div
            className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-display font-bold tracking-wide"
            style={{
              background:
                role === "mafia"
                  ? "rgba(229,62,62,0.15)"
                  : "rgba(59,130,246,0.15)",
              border:
                role === "mafia"
                  ? "1px solid rgba(229,62,62,0.3)"
                  : "1px solid rgba(59,130,246,0.3)",
              color: role === "mafia" ? "#fc8181" : "#60a5fa",
            }}
          >
            {role === "mafia" ? "🔪 Mafia" : "🏛️ Civilian"}
          </div>
        </div>

        {/* Members row */}
        {members.length > 0 && (
          <div
            className="px-4 pb-3 flex items-center gap-2 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            <span
              className="font-display text-xs tracking-wider uppercase flex-shrink-0"
              style={{ color: "rgba(255,255,255,0.25)" }}
            >
              Room:
            </span>
            {mafiaCount > 0 && (
              <span
                className="member-pill flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-display font-semibold"
                style={{
                  background: "rgba(229,62,62,0.1)",
                  border: "1px solid rgba(229,62,62,0.2)",
                  color: "#fc8181",
                }}
              >
                🔪 Mafia ×{mafiaCount}
              </span>
            )}
            {civilianCount > 0 && (
              <span
                className="member-pill flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-display font-semibold"
                style={{
                  background: "rgba(59,130,246,0.1)",
                  border: "1px solid rgba(59,130,246,0.2)",
                  color: "#60a5fa",
                }}
              >
                🏛️ Civilian ×{civilianCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1 relative z-10">
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center">
            <div className="text-center space-y-2">
              <p
                className="font-display text-lg font-bold"
                style={{ color: "rgba(255,255,255,0.15)" }}
              >
                The room is quiet.
              </p>
              <p
                className="font-body text-sm"
                style={{ color: "rgba(255,255,255,0.1)" }}
              >
                Be the first to speak.
              </p>
            </div>
          </div>
        )}

        {messages.map((msg, i) => {
          if (msg.type === "system") {
            return (
              <div key={i} className="flex justify-center py-2">
                <span
                  className="msg-system font-body text-xs px-3 py-1 rounded-full glass-light"
                  style={{ border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  {msg.text}
                </span>
              </div>
            );
          }

          const isMafia = msg.role === "mafia";

          return (
            <div
              key={i}
              className={`flex flex-col ${isMafia ? "msg-mafia" : "msg-civilian"}`}
            >
              <div className="flex items-baseline gap-2 mb-0.5 px-1">
                <span className="sender-tag font-display font-bold text-xs tracking-wide">
                  {msg.sender}
                </span>
                <span
                  className="font-body text-xs"
                  style={{ color: "rgba(255,255,255,0.2)" }}
                >
                  {formatTime(msg.timestamp)}
                </span>
              </div>
              <div
                className="glass-light rounded-xl rounded-tl-sm px-3.5 py-2.5 max-w-xs sm:max-w-sm md:max-w-md inline-block"
                style={{
                  borderLeft: isMafia
                    ? "2px solid rgba(229,62,62,0.4)"
                    : "2px solid rgba(59,130,246,0.4)",
                }}
              >
                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  {msg.text}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div
        className="glass flex-shrink-0 relative z-10 p-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type a message..."
            maxLength={500}
            className="flex-1 glass-light rounded-xl px-4 py-3 font-body text-sm outline-none transition-all duration-200"
            style={{
              color: "rgba(255,255,255,0.85)",
              caretColor: "#3b82f6",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "rgba(59,130,246,0.4)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255,255,255,0.06)";
            }}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="send-btn flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-200"
            style={{
              background: input.trim()
                ? "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                : "rgba(255,255,255,0.05)",
              border: input.trim()
                ? "1px solid rgba(59,130,246,0.4)"
                : "1px solid rgba(255,255,255,0.06)",
              color: input.trim() ? "#fff" : "rgba(255,255,255,0.2)",
              cursor: input.trim() ? "pointer" : "not-allowed",
            }}
          >
            ↑
          </button>
        </div>
        <p
          className="text-center mt-2 font-body text-xs"
          style={{ color: "rgba(255,255,255,0.15)" }}
        >
          Press Enter to send · Anonymous messaging
        </p>
      </div>
    </div>
  );
}
