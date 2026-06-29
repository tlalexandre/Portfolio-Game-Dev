/**
 * Minimal CTA card for the Chroma cube face.
 * Gradient background (screenshot will replace it once the prototype has visuals).
 * Fires camera:dive → CameraRig zooms toward the face → project:enter → overlay opens.
 */
export default function ChromaFace({ isActive }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
        color: "#fff",
        // Gradient sits underneath as a fallback while the poster loads
        background: "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
        overflow: "hidden",
      }}
    >
      {/* Poster frame from the Chroma Awakening Level clip */}
      <img
        src="/videos/chroma-awakening.jpg"
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Darkening veil for contrast */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />

      {/* Content */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "16px",
        }}
      >
        {/* Status pill */}
        <span style={{
          fontSize: "8px",
          padding: "3px 10px",
          borderRadius: "99px",
          border: "1px solid rgba(100,220,130,0.4)",
          color: "rgba(100,220,130,0.75)",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}>
          Active · Prototype
        </span>

        {/* Title */}
        <p style={{
          margin: 0,
          fontSize: "18px",
          fontWeight: "600",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.88)",
        }}>
          Chroma
        </p>

        {/* CTA */}
        <button
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent("camera:dive", { detail: { project: "chroma" } })
            )
          }
          style={{
            padding: "9px 22px",
            borderRadius: "7px",
            border: "1px solid rgba(255,255,255,0.28)",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "600",
            letterSpacing: "0.05em",
            background: "rgba(255,255,255,0.07)",
            cursor: "pointer",
            transition: "background 0.15s, border-color 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.15)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.46)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.07)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)";
          }}
        >
          Learn More →
        </button>
      </div>
    </div>
  );
}
