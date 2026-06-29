// Add thumbnails to src/assets/ and import them here when ready.
import { useIsMobile } from "../../hooks/useIsMobile";

// Face-space offsets (u = screen-right, v = screen-up) for each card in the
// 2×2 grid. The right face has faceRight=[0,0,-1] and faceUp=[0,1,0], so
// CameraRig will convert these to world-space and aim the dive accordingly.
const PROJECTS = [
  {
    id: "neon-defence",
    name: "Neon Defence",
    desc: "Tower defence built in Phaser.js · 1st place, DevGames 2023",
    tags: ["JavaScript", "Phaser.js", "Game Jam"],
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    poster: "/videos/neon-defence.jpg",
    offset: { u: -0.18, v: 0.13 }, // top-left card
  },
  {
    id: "hackathon",
    name: "Hackathon Project",
    desc: "2nd place — [Event name here]",
    tags: ["Game Jam"],
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    offset: { u: 0.18, v: 0.13 },  // top-right card
  },
  {
    id: "unpatched",
    name: "UNPATCHED",
    desc: "Game design exercise — concept doc & GDD",
    tags: ["Game Design", "GDD"],
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    offset: { u: -0.18, v: -0.20 }, // bottom-left card
  },
  {
    id: "juniper",
    name: "Wicked Wizard",
    desc: "Juniper game jam · 7-day UE5 build · dev-log progression",
    tags: ["Game Jam", "UE5"],
    gradient: "linear-gradient(135deg, #134e5e 0%, #71b280 100%)",
    poster: "/images/wicked-wizard.png",
    offset: { u: 0.18, v: -0.20 },  // bottom-right card
  },
];

export default function OtherProjectsFace({ isActive }) {
  const isMobile = useIsMobile();

  const handleCardClick = (project) => {
    if (project.placeholder || !project.id) return;
    window.dispatchEvent(
      new CustomEvent("camera:dive", {
        detail: { project: project.id, offset: project.offset },
      })
    );
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        background: "rgba(0,0,0,0.32)",
        // On portrait phones the cube's side edges clip the face's outer ~12%,
        // so pad the grid inward to keep card names inside the visible band.
        padding: isMobile ? "30px 62px 26px" : "22px 22px 18px",
        gap: "14px",
        boxSizing: "border-box",
      }}
    >
      {/* Face label */}
      <p style={{
        margin: 0,
        fontSize: "9px",
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.38)",
      }}>
        Other Projects
      </p>

      {/* 2×2 grid */}
      <div style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "1fr 1fr",
        gap: "10px",
      }}>
        {PROJECTS.map((p) => (
          <button
            key={p.id ?? p.name}
            onClick={() => handleCardClick(p)}
            disabled={!!p.placeholder}
            style={{
              all: "unset",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.08)",
              overflow: "hidden",
              opacity: p.placeholder ? 0.35 : 1,
              display: "flex",
              flexDirection: "column",
              cursor: p.placeholder ? "default" : "pointer",
              transition: "border-color 0.15s, transform 0.15s",
              position: "relative",
            }}
            onMouseEnter={(e) => {
              if (p.placeholder) return;
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)";
              e.currentTarget.style.transform = "scale(1.025)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {/* Thumbnail */}
            <div style={{
              flex: "0 0 55%",
              background: p.gradient,
              position: "relative",
            }}>
              {p.poster && (
                <img
                  src={p.poster}
                  alt=""
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
              {p.placeholder && (
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)" }}>···</span>
                </div>
              )}
            </div>

            {/* Info */}
            <div style={{
              flex: 1,
              background: "rgba(0,0,0,0.55)",
              padding: "8px 10px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}>
              <p style={{
                fontSize: "11px",
                fontWeight: "600",
                margin: 0,
                color: p.placeholder ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.88)",
                lineHeight: 1.2,
              }}>
                {p.name}
              </p>
              {p.tags.length > 0 && (
                <div style={{ display: "flex", gap: "3px", flexWrap: "wrap" }}>
                  {p.tags.map((t) => (
                    <span key={t} style={{
                      fontSize: "7px",
                      padding: "1px 5px",
                      borderRadius: "99px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "rgba(255,255,255,0.35)",
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
