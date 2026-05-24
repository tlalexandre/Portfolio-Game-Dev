export default function HeroFace({ isActive }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        padding: "40px",
        textAlign: "center",
        gap: "10px",
      }}
    >
      <style>{`
        @keyframes hero-pulse {
          0%, 100% { opacity: 0.2; }
          50%       { opacity: 0.55; }
        }
        .hero-hint { animation: hero-pulse 2.8s ease-in-out infinite; }
      `}</style>

      <h1
        style={{
          fontSize: "64px",
          fontWeight: "800",
          letterSpacing: "-3px",
          lineHeight: 1,
          margin: 0,
        }}
      >
        Tanguy
      </h1>

      <p
        style={{
          fontSize: "13px",
          color: "rgba(255,255,255,0.5)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          margin: "4px 0 0",
        }}
      >
        Technical Designer
      </p>

      <p
        style={{
          fontSize: "10px",
          color: "rgba(255,255,255,0.28)",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          margin: 0,
        }}
      >
        UE5 · Blueprints · Level Design
      </p>

      <p
        style={{
          fontSize: "13px",
          color: "rgba(255,255,255,0.5)",
          fontStyle: "italic",
          lineHeight: 1.6,
          margin: "20px 0 0",
          maxWidth: "320px",
        }}
      >
        "I design game systems and spaces that make players feel clever"
      </p>

      <p
        className="hero-hint"
        style={{
          fontSize: "11px",
          color: "rgba(255,255,255,0.4)",
          letterSpacing: "0.2em",
          margin: "40px 0 0",
        }}
      >
        ← explore →
      </p>
    </div>
  );
}
