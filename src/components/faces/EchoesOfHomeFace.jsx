import { useEffect } from "react";

const ITCH_URL = null; // set when published on itch.io

/**
 * Minimal CTA card for the Echoes of Home cube face.
 *
 * On click, fires `camera:dive` (not `project:enter` directly).
 * CameraRig listens, zooms the camera toward the face, then fires
 * `project:enter` on completion — giving the "dive through the face" feel.
 */
export default function EchoesOfHomeFace({ isActive }) {
  // Reset FacePlane to overview image when navigating away
  useEffect(() => {
    if (!isActive) {
      window.dispatchEvent(new CustomEvent("echoes:section", { detail: 0 }));
    }
  }, [isActive]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        fontFamily: "system-ui, sans-serif",
        color: "#fff",
        background: "rgba(0,0,0,0.32)",
      }}
    >
      {/* Project name — larger so it reads clearly on the face */}
      <p style={{
        margin: 0,
        fontSize: "18px",
        fontWeight: "600",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.82)",
      }}>
        Echoes of Home
      </p>

      {/* CTA — dispatches camera:dive so CameraRig zooms in first */}
      <button
        onClick={() =>
          window.dispatchEvent(
            new CustomEvent("camera:dive", { detail: { project: "echoes" } })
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

      {ITCH_URL && (
        <a
          href={ITCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.3)",
            textDecoration: "none",
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.65)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
        >
          ↗ itch.io
        </a>
      )}
    </div>
  );
}
