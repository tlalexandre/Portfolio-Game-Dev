export default function ReservedFace({ isActive }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(255,255,255,0.18)",
        fontFamily: "system-ui, sans-serif",
        gap: "8px",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "18px", margin: 0, letterSpacing: "0.1em" }}>···</p>
      <p style={{ fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", margin: 0 }}>
        More coming soon
      </p>
    </div>
  );
}
