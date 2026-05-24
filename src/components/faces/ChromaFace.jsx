// Drop your screenshot/video thumbnail into src/assets/ and update the import:
// import chromaImg from '../../assets/chroma.jpg';
const chromaImg = null;

const S = {
  sectionTitle: {
    fontSize: "9px",
    color: "rgba(255,255,255,0.3)",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    margin: "0 0 6px 0",
    fontWeight: "600",
  },
  body: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.6)",
    lineHeight: 1.75,
    margin: 0,
  },
  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.07)",
    margin: "18px 0",
    border: "none",
  },
};

export default function ChromaFace({ isActive }) {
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
        .chroma-scroll::-webkit-scrollbar { width: 3px; }
        .chroma-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 2px; }
        .chroma-scroll::-webkit-scrollbar-track { background: transparent; }
        .chroma-scroll { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.12) transparent; }
      `}</style>

      {/* Hero visual */}
      <div
        style={{
          flex: "0 0 55%",
          background: chromaImg
            ? `url(${chromaImg}) center/cover no-repeat`
            : "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {!chromaImg && (
          <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            Mechanic demo — coming soon
          </span>
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.6) 100%)", pointerEvents: "none" }} />
      </div>

      {/* Scrollable info panel */}
      <div
        className="chroma-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 28px 32px",
          background: "rgba(0,0,0,0.78)",
        }}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "8px" }}>
          <div>
            <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 6px 0" }}>
              Prototype · In Development
            </p>
            <h2 style={{ fontSize: "26px", fontWeight: "700", margin: 0, letterSpacing: "-0.5px" }}>
              Chroma
            </h2>
          </div>
          {/* Status badge */}
          <span style={{ fontSize: "9px", padding: "4px 10px", borderRadius: "99px", border: "1px solid rgba(100,200,120,0.4)", color: "rgba(100,220,130,0.8)", letterSpacing: "0.1em", textTransform: "uppercase", whiteSpace: "nowrap", marginTop: "6px" }}>
            Active
          </span>
        </div>

        {/* Hook — placeholder until you find the words */}
        <p style={{ ...S.body, fontStyle: "italic", color: "rgba(255,255,255,0.5)", margin: "0 0 10px 0" }}>
          "[Hook — define once you have clearer words for the feel of playing Chroma]"
        </p>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {["UE5", "Blueprints", "Mechanic Design", "Prototype"].map((t) => (
            <span key={t} style={{ fontSize: "10px", padding: "3px 9px", borderRadius: "99px", border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.45)" }}>
              {t}
            </span>
          ))}
        </div>

        <hr style={S.divider} />

        {/* Mechanic */}
        <p style={S.sectionTitle}>The Colour System</p>
        <p style={S.body}>
          The player character shifts between three colour states. Every object in the world belongs to a colour channel — when your state matches, those objects are solid and traversable; when it doesn't, they phase out of existence. The same space reads as a safe corridor in red and an open drop in blue.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Switching is instant and costs nothing. The constraint is attention: you must build a mental map of which geometry exists in which state before committing to a path.
        </p>

        <hr style={S.divider} />

        {/* Design intent */}
        <p style={S.sectionTitle}>Design Intent</p>
        <p style={S.body}>
          I wanted a mechanic where the player's primary resource is information, not reaction speed. Chroma is deliberately not a twitch game — the challenge is spatial reasoning. A player who thinks carefully should always outperform one who acts quickly.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Three states was a deliberate constraint after early prototypes with five. More states multiplied complexity without adding depth — narrowing to three forced richer interactions within a tighter system.
        </p>

        <hr style={S.divider} />

        {/* Status */}
        <p style={S.sectionTitle}>Current Status</p>
        <p style={S.body}>
          Currently designing the first full level around this mechanic. The core loop is proven in a prototype room; the next step is building a complete 5-minute experience with a proper difficulty arc. Active — not abandoned.
        </p>

        <hr style={S.divider} />

        {/* Skills line */}
        <p style={{ ...S.sectionTitle, margin: 0 }}>Skills Demonstrated</p>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", lineHeight: 1.6, margin: "6px 0 0" }}>
          Mechanic prototyping · Blueprint scripting · Systems design · Iterative level design · Player-centred design thinking
        </p>
      </div>
    </div>
  );
}
