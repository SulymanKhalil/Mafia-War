"use client";

export default function Lobby({ onEnter }) {
  const [role, setRole] = window.__React.useState(null);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative noise-bg">
      {/* Background radial glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(14, 31, 56, 0.8) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            <span
              className="text-xs font-body tracking-[0.25em] uppercase"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Dark Room Active
            </span>
          </div>
          <h1
            className="font-display text-5xl font-extrabold tracking-tight mb-2"
            style={{
              background: "linear-gradient(135deg, #e8edf5 0%, #7fa8d4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            MAFIA
          </h1>
          <p
            className="font-body text-sm"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Choose your allegiance. Enter the room.
          </p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-6 space-y-5">
          <p
            className="font-display text-xs tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Select Role
          </p>

          {/* Role buttons */}
          <div className="grid grid-cols-2 gap-3">
            {/* Mafia */}
            <button
              onClick={() => setRole("mafia")}
              className={`role-btn role-btn-mafia glass-light rounded-xl p-4 flex flex-col items-center gap-2 border ${
                role === "mafia"
                  ? "active"
                  : "border-transparent hover:border-red-500/30"
              }`}
            >
              <span className="text-2xl">🔪</span>
              <span
                className="font-display font-bold text-sm tracking-wide"
                style={{
                  color: role === "mafia" ? "#fc8181" : "rgba(255,255,255,0.7)",
                }}
              >
                Mafia
              </span>
              <span
                className="font-body text-xs text-center leading-relaxed"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                Hidden in the shadows
              </span>
            </button>

            {/* Civilian */}
            <button
              onClick={() => setRole("civilian")}
              className={`role-btn role-btn-civilian glass-light rounded-xl p-4 flex flex-col items-center gap-2 border ${
                role === "civilian"
                  ? "active"
                  : "border-transparent hover:border-blue-500/30"
              }`}
            >
              <span className="text-2xl">🏛️</span>
              <span
                className="font-display font-bold text-sm tracking-wide"
                style={{
                  color:
                    role === "civilian" ? "#60a5fa" : "rgba(255,255,255,0.7)",
                }}
              >
                Civilian
              </span>
              <span
                className="font-body text-xs text-center leading-relaxed"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                Voice of the town
              </span>
            </button>
          </div>

          {/* Enter button */}
          <button
            onClick={() => role && onEnter(role)}
            disabled={!role}
            className="enter-btn w-full py-3.5 rounded-xl font-display font-bold text-sm tracking-[0.1em] uppercase transition-all duration-200"
            style={{
              background: role
                ? "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)"
                : "rgba(255,255,255,0.05)",
              color: role ? "#fff" : "rgba(255,255,255,0.2)",
              cursor: role ? "pointer" : "not-allowed",
              border: role
                ? "1px solid rgba(59,130,246,0.4)"
                : "1px solid rgba(255,255,255,0.06)",
            }}
          >
            Enter Room →
          </button>
        </div>

        {/* Footer */}
        <p
          className="text-center mt-6 font-body text-xs"
          style={{ color: "rgba(255,255,255,0.15)" }}
        >
          Anonymous · No records · Dark room
        </p>
      </div>
    </div>
  );
}
