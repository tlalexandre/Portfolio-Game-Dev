import { useRef, useCallback, useEffect } from "react";

// Replace with your actual itch.io game URL once published
const ITCH_URL = null;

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

function CaseStudy({ title, feeling, wrongPath, ramp }) {
  return (
    <div style={{
      padding: "12px 14px",
      borderRadius: "8px",
      border: "1px solid rgba(255,255,255,0.08)",
      background: "rgba(255,255,255,0.03)",
      display: "flex",
      flexDirection: "column",
      gap: "6px",
    }}>
      <p style={{ fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.75)", margin: 0 }}>
        {title}
      </p>
      <p style={{ ...S.body, fontSize: "11px" }}>
        <span style={{ color: "rgba(255,255,255,0.3)", fontWeight: "600" }}>Feel · </span>{feeling}
      </p>
      <p style={{ ...S.body, fontSize: "11px" }}>
        <span style={{ color: "rgba(255,255,255,0.3)", fontWeight: "600" }}>Wrong path · </span>{wrongPath}
      </p>
      <p style={{ ...S.body, fontSize: "11px" }}>
        <span style={{ color: "rgba(255,255,255,0.3)", fontWeight: "600" }}>Ramp · </span>{ramp}
      </p>
    </div>
  );
}

export default function EchoesOfHomeFace({ isActive }) {
  const panelRef = useRef(null);
  // One ref per scroll section — index maps to ECHOES_IMAGES index in Scene.jsx
  const sec0Ref = useRef(null); // header     → exterior street
  const sec1Ref = useRef(null); // mechanic   → puzzle room
  const sec2Ref = useRef(null); // design     → grand rotunda
  const sec3Ref = useRef(null); // process    → blueprint
  const activeSectionRef = useRef(0);

  const handleScroll = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;

    // Trigger when a section header reaches 40% from the top of the visible panel
    const triggerY = panel.getBoundingClientRect().top + panel.clientHeight * 0.4;

    const markers = [sec0Ref, sec1Ref, sec2Ref, sec3Ref];
    let active = 0;
    markers.forEach((ref, i) => {
      if (ref.current && ref.current.getBoundingClientRect().top <= triggerY) {
        active = i;
      }
    });

    if (active !== activeSectionRef.current) {
      activeSectionRef.current = active;
      window.dispatchEvent(new CustomEvent("echoes:section", { detail: active }));
    }
  }, []);

  // Reset scroll and image to section 0 when face becomes inactive
  useEffect(() => {
    if (!isActive) {
      if (panelRef.current) panelRef.current.scrollTop = 0;
      if (activeSectionRef.current !== 0) {
        activeSectionRef.current = 0;
        window.dispatchEvent(new CustomEvent("echoes:section", { detail: 0 }));
      }
    }
  }, [isActive]);

  return (
    <div style={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      color: "#fff",
      fontFamily: "system-ui, sans-serif",
      overflow: "hidden",
    }}>
      <style>{`
        .eof-scroll::-webkit-scrollbar { width: 3px; }
        .eof-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 2px; }
        .eof-scroll::-webkit-scrollbar-track { background: transparent; }
        .eof-scroll { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.12) transparent; }
      `}</style>

      {/* Transparent spacer — WebGL FacePlane renders behind this */}
      <div style={{ flex: "0 0 55%", pointerEvents: "none" }} />

      {/* Scrollable info panel */}
      <div
        ref={panelRef}
        className="eof-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 28px 32px",
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.88) 28%)",
        }}
        onScroll={handleScroll}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        {/* ── SECTION 0: Header (image: exterior street) ── */}
        <div ref={sec0Ref} />

        <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 6px 0" }}>
          Diploma Project · 2024
        </p>
        <h2 style={{ fontSize: "26px", fontWeight: "700", margin: "0 0 8px 0", letterSpacing: "-0.5px" }}>
          Echoes of Home
        </h2>
        <p style={{ ...S.body, fontStyle: "italic", color: "rgba(255,255,255,0.5)", margin: "0 0 10px 0" }}>
          "A puzzle game where the solution exists in a dimension you can't always see"
        </p>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {["UE5", "Blueprints", "Level Design", "Puzzle Design", "Environment Art"].map((t) => (
            <span key={t} style={{ fontSize: "10px", padding: "3px 9px", borderRadius: "99px", border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.45)" }}>
              {t}
            </span>
          ))}
        </div>

        <hr style={S.divider} />

        {/* ── SECTION 1: Mechanic (image: puzzle room with dimension objects) ── */}
        <div ref={sec1Ref} />
        <p style={S.sectionTitle}>The Mechanic</p>
        <p style={S.body}>
          The player finds a pair of Dimensional Glasses — a hand-crafted artefact
          that reveals a hidden layer of reality. Objects that appear empty or unreachable
          in the normal world become solid and interactive through the lens.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Wearing the glasses shifts lighting, exposes hidden geometry, and changes
          the sound mix. The challenge is not reflexes — it is learning to read
          the same space twice and reconcile what each version of the room is telling you.
        </p>

        <hr style={S.divider} />

        {/* ── SECTION 2: Design (image: grand rotunda interior) ── */}
        <div ref={sec2Ref} />
        <p style={S.sectionTitle}>Design Breakdown</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <CaseStudy
            title="Puzzle 1 — Title here"
            feeling="Player is meant to feel the mechanic click for the first time — an 'aha' with no pressure."
            wrongPath="The wrong path is physically reachable but hits a dead end. It teaches that both dimensions need checking before committing."
            ramp="Introduce glasses only. Generous geometry, no time pressure, single solution."
          />
          <CaseStudy
            title="Puzzle 2 — Title here"
            feeling="Player should feel clever for spotting a clue they walked past the first time."
            wrongPath="A platform that looks stable in the normal world phases out with the glasses on — teaches to verify before stepping."
            ramp="Add: dimension-dependent hazards. Player must now manage switch timing."
          />
          <CaseStudy
            title="Puzzle 3 — Title here"
            feeling="Genuine uncertainty — the answer isn't obvious from static observation alone."
            wrongPath="Multiple plausible wrong paths, each teaching a different aspect of the system before failing."
            ramp="Combine: timed switch + environmental storytelling used as a puzzle clue."
          />
        </div>

        <hr style={S.divider} />

        {/* ── SECTION 3: Process (image: blueprint) ── */}
        <div ref={sec3Ref} />
        <p style={S.sectionTitle}>Process</p>
        <p style={S.body}>
          The Dimensional Glasses are not just a mechanic — they are a prop with a full
          in-world design document. The blueprint, user manual, and character model were
          all built before the first puzzle room, so the aesthetic logic was in place
          before level design began.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Blockouts went through three iterations. The main lesson: puzzle rooms need
          stronger visual contrast between the normal and dimensional layers — players
          do not look for clues they cannot see. Lighting became the primary teacher.
        </p>

        <hr style={S.divider} />

        <p style={{ ...S.sectionTitle, margin: 0 }}>Skills Demonstrated</p>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", lineHeight: 1.6, margin: "6px 0 16px" }}>
          Puzzle design · Level blockout & iteration · Blueprint scripting · Prop & environment art · Narrative integration · UE5 lighting
        </p>

        {/* CTA */}
        <a
          href={ITCH_URL || "https://banditcook.itch.io/"}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 18px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.25)",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "600",
            textDecoration: "none",
            background: "rgba(255,255,255,0.06)",
            letterSpacing: "0.04em",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; }}
        >
          ↗ Play on itch.io
        </a>
      </div>
    </div>
  );
}
