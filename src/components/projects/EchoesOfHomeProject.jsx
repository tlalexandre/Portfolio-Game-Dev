import { useState } from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import DimensionSyncDiagram from "../diagrams/DimensionSyncDiagram";
import echoes0 from "../../assets/Echoes_Of_Home/echoes-of-home.png";
import echoes1 from "../../assets/Echoes_Of_Home/Screenshot 2026-04-04 162347.png";
import echoes3 from "../../assets/Echoes_Of_Home/Screenshot 2025-11-24 122451.png";
import echoes4 from "../../assets/Echoes_Of_Home/Screenshot 2025-12-27 112249.png";
import echoes5 from "../../assets/Echoes_Of_Home/Screenshot 2026-04-17 154559.png";
import echoes6 from "../../assets/Echoes_Of_Home/Screenshot 2026-01-01 213549.png";

const ITCH_URL = "https://banditcook.itch.io/echoes-of-home";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "mechanic", label: "Mechanic" },
  { id: "design", label: "Design" },
  { id: "technical", label: "Technical" },
  { id: "art", label: "Art" },
];

const TAB_IMAGES = {
  overview: echoes0,
  mechanic: echoes1,
  design: echoes3,
  technical: echoes4,
  art: echoes6,
};

// Gameplay screenshots fill the column ("cover"); the portrait concept art is
// shown whole and centred ("contain") so it isn't cropped at the top.
const TAB_IMAGE_FIT = {
  art: "contain",
};

const S = {
  label: {
    fontSize: "9px",
    color: "rgba(255,255,255,0.3)",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    fontWeight: "600",
    margin: "0 0 8px 0",
  },
  body: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.6)",
    lineHeight: 1.75,
    margin: 0,
  },
  card: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(255,255,255,0.03)",
  },
  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.07)",
    margin: "18px 0",
    border: "none",
  },
};

// ─── SECTION COMPONENTS ────────────────────────────────────────────────────

function OverviewSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
      <div>
        <p
          style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.28)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            margin: "0 0 6px",
          }}
        >
          Non-Combat First-Person Puzzle · UE5 · Diploma Vertical Slice
        </p>
        <p
          style={{
            fontSize: "15px",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.5,
            margin: 0,
          }}
        >
          "Move between the Past and the Present to set time back in order."
        </p>
      </div>

      <div>
        <p style={S.label}>What It Is</p>
        <p style={S.body}>
          A spatial puzzle game set in a decaying family manor. You play as
          Jean, heir to the Kerouac family, navigating between the Past and the
          Present to restore the correct order of time — and to uncover the
          story of your own bloodline.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          No combat, no fail states. The only challenge is reading the
          difference between two dimensions and reasoning across them.
        </p>
      </div>

      <div>
        <p style={S.label}>Core Concept</p>
        <p
          style={{
            ...S.body,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.45)",
          }}
        >
          "What if you could change how things were — to change how things are?"
        </p>
      </div>

      <div>
        <p style={S.label}>References</p>
        <p style={{ ...S.body, fontSize: "12px" }}>
          <span style={{ color: "rgba(255,255,255,0.65)", fontWeight: "600" }}>
            Portal 1 / 2
          </span>
          {" — mechanic clarity, teach-through-play · "}
          <span style={{ color: "rgba(255,255,255,0.65)", fontWeight: "600" }}>
            Outer Wilds
          </span>
          {" — environmental storytelling · "}
          <span style={{ color: "rgba(255,255,255,0.65)", fontWeight: "600" }}>
            Blue Prince
          </span>
          {" — spatial puzzle design"}
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "10px",
        }}
      >
        {[
          ["9", "Rooms built"],
          ["5", "Puzzles"],
          ["2", "Dimensions"],
        ].map(([val, lbl]) => (
          <div key={lbl} style={{ ...S.card, textAlign: "center" }}>
            <p
              style={{
                fontSize: "24px",
                fontWeight: "700",
                margin: "0 0 2px",
                letterSpacing: "-0.5px",
              }}
            >
              {val}
            </p>
            <p
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.35)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                margin: 0,
              }}
            >
              {lbl}
            </p>
          </div>
        ))}
      </div>

      {ITCH_URL && (
        <a
          href={ITCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.25)",
            color: "#fff",
            fontSize: "13px",
            fontWeight: "600",
            textDecoration: "none",
            background: "rgba(255,255,255,0.06)",
            alignSelf: "flex-start",
          }}
        >
          ↗ Play on itch.io
        </a>
      )}
    </div>
  );
}

function MechanicSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div>
        <p style={S.label}>Two Dimensions, One World</p>
        <p style={S.body}>
          The Past and the Present coexist in the same space. The Present is
          built at ground level; I duplicate its geometry 10,000 units below to
          hold the Past. A SceneCapture2D that mirrors the player's camera
          renders that hidden layer on demand, and a pair of Glasses toggles
          between the two to solve each puzzle.
        </p>
      </div>

      <DimensionSyncDiagram />

      <hr style={S.divider} />

      <div>
        <p style={S.label}>Worked Example — The Debris Wall</p>
        <div
          style={{
            ...S.card,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <p style={{ ...S.body, fontSize: "12px" }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "700" }}>
              Setup ·{" "}
            </span>
            A room with three pressure plates, a movable cube, and a heap of
            debris. From the corridor, one of the doorways into the room is
            blocked by that debris.
          </p>
          <p style={{ ...S.body, fontSize: "12px" }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "700" }}>
              The reveal ·{" "}
            </span>
            Looking into the Past through the Glasses shows a wall standing
            exactly where the debris now lies. Position yourself behind that
            wall in the Past, toggle again, and the pressure-plate combination
            is written on it — recorded before it crumbled.
          </p>
          <p style={{ ...S.body, fontSize: "12px" }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "700" }}>
              The point ·{" "}
            </span>
            The solution only exists in the time the Present is hiding. Every
            puzzle lives in that gap between the two dimensions.
          </p>
        </div>
      </div>
    </div>
  );
}

function DesignSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div>
        <p style={S.label}>Difference-Driven Design</p>
        <p
          style={{
            fontSize: "14px",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.5,
            margin: "0 0 10px",
          }}
        >
          Every solution comes from the difference between the two dimensions —
          never from one alone.
        </p>
        <p style={S.body}>
          Early on, the player can only look into the Past. Once that reading is
          mastered, they gain the ability to act across both times: a path
          blocked in one can be opened by switching to the other — or by
          repositioning objects in the Past to reshape what the Present becomes.
        </p>
      </div>

      <div>
        <p style={S.label}>Principles</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {[
            "Solutions live in the gap between Past and Present, never in a single time",
            "Teach reading the Past first; grant travel between times only once it is mastered",
            "A blocked path resolves by changing time, or by changing the Past to alter the Present",
            "No timers, no fail states — difficulty is purely spatial reasoning",
          ].map((rule, i) => (
            <p
              key={i}
              style={{
                ...S.body,
                fontSize: "12px",
                display: "flex",
                gap: "8px",
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.2)", flexShrink: 0 }}>
                —
              </span>
              {rule}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function TechnicalSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div>
        <p style={S.label}>Built in Blueprints</p>
        <p style={S.body}>
          The whole game is scripted in Unreal Engine's Blueprint system. I
          prioritised a clean architecture in which systems talk to each other
          through interfaces rather than hard references — so each mechanic
          works in synergy with the others instead of depending on them.
        </p>
      </div>

      <div>
        <p style={S.label}>How That Pays Off</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {[
            "Interface-driven communication — no direct casts between systems",
            "Each mechanic is self-contained and composes cleanly with the rest",
            "Late changes stay local — reworking one system never cascades into unrelated ones",
          ].map((point, i) => (
            <p
              key={i}
              style={{
                ...S.body,
                fontSize: "12px",
                display: "flex",
                gap: "8px",
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.2)", flexShrink: 0 }}>
                —
              </span>
              {point}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArtSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <div>
        <p style={S.label}>Art Direction</p>
        <p style={S.body}>
          A cel-shaded, hand-painted look — a soft, mysterious manor meant to
          draw the player into exploring every room. The two dimensions are kept
          clearly distinct so the player is never confused about which time they
          are standing in.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          The world pairs Art Nouveau architecture with early scientific motifs,
          grounding the era in which the crystal was discovered and pulling the
          player deeper into the family's story.
        </p>
      </div>
    </div>
  );
}

const TAB_CONTENT = {
  overview: OverviewSection,
  mechanic: MechanicSection,
  design: DesignSection,
  technical: TechnicalSection,
  art: ArtSection,
};

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────

export function EchoesOfHomeProject({ onClose }) {
  const [tab, setTab] = useState({ id: "overview", dir: 0 });
  const isMobile = useIsMobile();

  const tabButtons = TABS.map((t) => {
    const active = t.id === tab.id;
    return (
      <button
        key={t.id}
        onClick={() => switchTab(t.id)}
        style={{
          background: active ? "rgba(255,255,255,0.08)" : "transparent",
          border: "none",
          padding: isMobile ? "7px 14px" : "6px 16px",
          fontSize: "12px",
          fontWeight: active ? "600" : "400",
          color: active ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.4)",
          cursor: "pointer",
          borderRadius: "6px",
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
          flexShrink: 0,
          transition: "background 0.15s, color 0.15s",
        }}
        onMouseEnter={(e) => {
          if (!active) {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.color = "rgba(255,255,255,0.7)";
          }
        }}
        onMouseLeave={(e) => {
          if (!active) {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "rgba(255,255,255,0.4)";
          }
        }}
      >
        {t.label}
      </button>
    );
  });

  const switchTab = (newId) => {
    if (newId === tab.id) return;
    const newIdx = TABS.findIndex((t) => t.id === newId);
    const curIdx = TABS.findIndex((t) => t.id === tab.id);
    setTab({ id: newId, dir: newIdx > curIdx ? 1 : -1 });
  };

  const Content = TAB_CONTENT[tab.id];

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#0a0a12",
        color: "#fff",
        fontFamily: "system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes slideInRight { from { transform: translateX(36px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideInLeft  { from { transform: translateX(-36px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .eof-text-col::-webkit-scrollbar { width: 4px; }
        .eof-text-col::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        .eof-text-col::-webkit-scrollbar-track { background: transparent; }
        .eof-text-col { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.1) transparent; }
      `}</style>

      {/* ── Header ── */}
      <header
        style={{
          height: "56px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          padding: isMobile ? "0 16px" : "0 32px",
          gap: isMobile ? "12px" : "20px",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(0,0,0,0.3)",
        }}
      >
        {/* Back */}
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.4)",
            fontSize: "13px",
            cursor: "pointer",
            padding: 0,
            display: "flex",
            alignItems: "center",
            gap: "6px",
            flexShrink: 0,
            letterSpacing: "0.01em",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.85)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.4)";
          }}
        >
          {isMobile ? "←" : "← Portfolio"}
        </button>

        <div
          style={{
            width: "1px",
            height: "18px",
            background: "rgba(255,255,255,0.1)",
            flexShrink: 0,
          }}
        />

        <p
          style={{
            fontSize: "14px",
            fontWeight: "600",
            margin: 0,
            color: "rgba(255,255,255,0.85)",
            flexShrink: 0,
            letterSpacing: "-0.2px",
          }}
        >
          Echoes of Home
        </p>

        {/* Tab bar — pushed to right (desktop only) */}
        {!isMobile && (
          <nav style={{ display: "flex", gap: "2px", marginLeft: "auto" }}>
            {tabButtons}
          </nav>
        )}
      </header>

      {/* Mobile tab strip — horizontally scrollable under the header */}
      {isMobile && (
        <nav
          style={{
            flexShrink: 0,
            display: "flex",
            gap: "4px",
            padding: "8px 12px",
            overflowX: "auto",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            background: "rgba(0,0,0,0.2)",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          {tabButtons}
        </nav>
      )}

      {/* ── Content area ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          overflowX: "hidden",
          overflowY: isMobile ? "auto" : "hidden",
          minHeight: 0,
        }}
      >
        {/* Image column — all images stacked, only active one visible */}
        <div
          style={{
            width: isMobile ? "100%" : "45%",
            height: isMobile ? "230px" : "auto",
            flexShrink: 0,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {Object.entries(TAB_IMAGES).map(([tabId, src]) => (
            <img
              key={tabId}
              src={src}
              alt=""
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: TAB_IMAGE_FIT[tabId] || "cover",
                objectPosition: "center",
                opacity: tabId === tab.id ? 1 : 0,
                transition: "opacity 0.45s ease",
                display: "block",
              }}
            />
          ))}
        </div>

        {/* Text column */}
        <div
          className="eof-text-col"
          style={{
            flex: isMobile ? "none" : 1,
            overflowY: isMobile ? "visible" : "auto",
            borderLeft: isMobile ? "none" : "1px solid rgba(255,255,255,0.06)",
            borderTop: isMobile ? "1px solid rgba(255,255,255,0.06)" : "none",
            padding: isMobile ? "28px 22px 56px" : "40px 52px",
            minWidth: 0,
          }}
        >
          {/* key forces remount → CSS animation fires on every tab switch */}
          <div
            key={tab.id}
            style={{
              animation:
                tab.dir === 0
                  ? "none"
                  : tab.dir > 0
                    ? "slideInRight 0.25s ease"
                    : "slideInLeft 0.25s ease",
            }}
          >
            <Content />
          </div>
        </div>
      </div>
    </div>
  );
}
