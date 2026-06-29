import { useIsMobile } from "../../hooks/useIsMobile";

const LINKS = [
  {
    label: "Email",
    icon: "✉",
    href: "mailto:tanguy.lalexandre@gmail.com",
    text: "tanguy.lalexandre@gmail.com",
  },
  {
    label: "GitHub",
    icon: "⌥",
    href: "https://github.com/tlalexandre",
    text: "github.com/tlalexandre",
  },
  {
    label: "LinkedIn",
    icon: "in",
    href: "https://www.linkedin.com/in/tanguy-l-alexandre-software-development/",
    text: "tanguy-l-alexandre",
  },
  {
    label: "itch.io",
    icon: "⬡",
    href: "https://banditcook.itch.io/",
    text: "banditcook.itch.io",
  },
];

const S = {
  body: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.6)",
    lineHeight: 1.75,
    margin: 0,
  },
  scroll: {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
};

export default function AboutContactFace({ isActive }) {
  const isMobile = useIsMobile();
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        // On portrait phones the cube's side edges clip the face's outer ~12%,
        // so pad inward (and stack) to keep the About/Contact content visible.
        padding: isMobile ? "28px 76px" : "36px 32px",
        gap: isMobile ? "18px" : "28px",
      }}
    >
      <style>{`
        .about-scroll::-webkit-scrollbar { width: 3px; }
        .about-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 2px; }
        .about-scroll::-webkit-scrollbar-track { background: transparent; }
        .about-scroll { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.12) transparent; }
      `}</style>

      {/* About — left column */}
      <div
        className="about-scroll"
        style={{ ...S.scroll }}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        <h2 style={{ fontSize: "20px", fontWeight: "700", margin: 0, letterSpacing: "-0.5px" }}>
          About
        </h2>

        <p style={{ ...S.body, color: "rgba(255,255,255,0.75)" }}>
          I spent seven years as a chef before moving into tech — both are about crafting experiences for other people.
        </p>

        <p style={S.body}>
          Full-Stack Diploma at Code Institute led me to four hackathons in a single year. That competitive streak pushed me toward game development — interactive spaces where design, systems, and player psychology all converge.
        </p>

        <p style={S.body}>
          Game Dev Diploma followed. Now I'm building puzzle games in UE5 and designing systems that feel fair, surprising, and repeatable.
        </p>

        <p style={S.body}>
          I'm looking for <strong style={{ color: "rgba(255,255,255,0.8)", fontWeight: "600" }}>Technical Designer</strong> or <strong style={{ color: "rgba(255,255,255,0.8)", fontWeight: "600" }}>Technical Artist</strong> roles — Dublin or remote Europe.
        </p>

        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)", lineHeight: 1.6, margin: 0 }}>
          What pulls me to game design: the moment a player solves something and feels clever — that's the only feedback that matters.
        </p>
      </div>

      {/* Divider */}
      <div style={{
        width: isMobile ? "auto" : "1px",
        height: isMobile ? "1px" : "auto",
        background: "rgba(255,255,255,0.08)",
        alignSelf: "stretch",
        flexShrink: 0,
      }} />

      {/* Contact — right column (full width below About on mobile) */}
      <div style={{ width: isMobile ? "100%" : "180px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "700", margin: 0, letterSpacing: "-0.5px" }}>
          Contact
        </h2>

        <div style={{ display: "flex", flexDirection: isMobile ? "row" : "column", flexWrap: "wrap", gap: isMobile ? "14px 22px" : "14px" }}>
          {LINKS.map(({ label, icon, href, text }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                color: "rgba(255,255,255,0.55)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
            >
              <span
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "6px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  flexShrink: 0,
                  background: "rgba(255,255,255,0.04)",
                }}
              >
                {icon}
              </span>
              <div>
                <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0 0 1px" }}>{label}</p>
                <p style={{ fontSize: "10px", margin: 0, lineHeight: 1.3 }}>{text}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
