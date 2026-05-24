// Add thumbnails to src/assets/ and import them:
// import neonDefenceImg from '../../assets/neon-defence.jpg';
const neonDefenceImg = null;

const PROJECTS = [
  {
    name: "Neon Defence",
    desc: "Tower defence built in Phaser.js — 1st place, DevGames 2023",
    tags: ["JavaScript", "Phaser.js", "Game Jam"],
    image: neonDefenceImg,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    link: "https://banditcook.itch.io/",
  },
  {
    name: "Hackathon Project",
    desc: "2nd place — [Event name here]",
    tags: ["[stack]", "Game Jam"],
    image: null,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    link: null,
  },
  {
    name: "UNPATCHED",
    desc: "Game design exercise — concept doc & GDD",
    tags: ["Game Design", "GDD", "Concept"],
    image: null,
    gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
    link: null, // add link to GDD/concept doc
  },
  {
    name: "More coming soon",
    desc: "Next project in progress",
    tags: [],
    image: null,
    gradient: "linear-gradient(135deg, #2c3e50 0%, #3d4f61 100%)",
    link: null,
    placeholder: true,
  },
];

export default function OtherProjectsFace({ isActive }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <style>{`
        .op-scroll::-webkit-scrollbar { width: 3px; }
        .op-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 2px; }
        .op-scroll::-webkit-scrollbar-track { background: transparent; }
        .op-scroll { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.12) transparent; }
      `}</style>

      <div
        className="op-scroll"
        style={{ flex: 1, overflowY: "auto", padding: "28px 28px 24px" }}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        <h2 style={{ fontSize: "22px", fontWeight: "700", margin: "0 0 18px 0", letterSpacing: "-0.5px" }}>
          Other Projects
        </h2>

        {/* 2×2 card grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {PROJECTS.map((p) => (
            <div
              key={p.name}
              style={{
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
                overflow: "hidden",
                opacity: p.placeholder ? 0.45 : 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Thumbnail */}
              <div
                style={{
                  height: "72px",
                  background: p.image
                    ? `url(${p.image}) center/cover no-repeat`
                    : p.gradient,
                  position: "relative",
                }}
              >
                {p.placeholder && (
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em" }}>···</span>
                  </div>
                )}
                {p.link && !p.placeholder && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      position: "absolute",
                      top: "6px",
                      right: "6px",
                      fontSize: "9px",
                      color: "rgba(255,255,255,0.7)",
                      background: "rgba(0,0,0,0.45)",
                      padding: "3px 7px",
                      borderRadius: "99px",
                      textDecoration: "none",
                      letterSpacing: "0.05em",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                  >
                    ↗ Play
                  </a>
                )}
              </div>

              {/* Info */}
              <div style={{ padding: "10px 12px 12px", display: "flex", flexDirection: "column", gap: "5px", flex: 1 }}>
                <p style={{ fontSize: "12px", fontWeight: "600", margin: 0, color: p.placeholder ? "rgba(255,255,255,0.35)" : "#fff" }}>
                  {p.name}
                </p>
                <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", margin: 0, lineHeight: 1.5 }}>
                  {p.desc}
                </p>
                {p.tags.length > 0 && (
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginTop: "2px" }}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: "8px",
                          padding: "2px 6px",
                          borderRadius: "99px",
                          border: "1px solid rgba(255,255,255,0.12)",
                          color: "rgba(255,255,255,0.35)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.25)", textAlign: "center", margin: "18px 0 0", letterSpacing: "0.05em", lineHeight: 1.6 }}>
          4 hackathons in one year — Full-Stack Diploma, Code Institute
        </p>
      </div>
    </div>
  );
}
