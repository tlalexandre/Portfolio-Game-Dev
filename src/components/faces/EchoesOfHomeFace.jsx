import { useRef, useCallback, useEffect } from "react";

const ITCH_URL = null;

const S = {
  sectionTitle: {
    fontSize: "9px",
    color: "rgba(255,255,255,0.3)",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    margin: "0 0 8px 0",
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
    margin: "20px 0",
    border: "none",
  },
};

// Placed where an image would appear inline — triggers FacePlane to switch
// to the matching image index and shows a faint caption labelling it.
function SectionTrigger({ sectionRef, caption }) {
  return (
    <div
      ref={sectionRef}
      style={{
        margin: "14px 0 8px",
        display: "flex",
        alignItems: "center",
        gap: "6px",
      }}
    >
      <span style={{
        fontSize: "8px",
        color: "rgba(255,255,255,0.18)",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        fontStyle: "italic",
      }}>
        ↑ {caption}
      </span>
    </div>
  );
}

function PuzzleCard({ roomName, walkthrough }) {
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
      <p style={{ fontSize: "11px", fontWeight: "600", color: "rgba(255,255,255,0.75)", margin: 0 }}>
        {roomName}
      </p>
      <p style={{ ...S.body, fontSize: "11px" }}>{walkthrough}</p>
    </div>
  );
}

function SystemCard({ name, description }) {
  return (
    <div style={{
      padding: "10px 14px",
      borderRadius: "6px",
      border: "1px solid rgba(255,255,255,0.07)",
      background: "rgba(255,255,255,0.02)",
    }}>
      <p style={{
        fontSize: "11px",
        fontWeight: "600",
        color: "rgba(255,255,255,0.65)",
        margin: "0 0 3px 0",
        fontFamily: "monospace",
        letterSpacing: "-0.02em",
      }}>
        {name}
      </p>
      <p style={{ ...S.body, fontSize: "11px", margin: 0 }}>{description}</p>
    </div>
  );
}

// FacePlane image index → content shown:
// 0 → overview             (echoes-of-home.png)
// 1 → Reality vs Alternate (2026-04-04)
// 2 → object sync          (2025-12-29)
// 3 → room / level         (2025-11-24)
// 4 → architecture         (2025-12-27)
// 5 → art / Yves           (2026-04-17)

export default function EchoesOfHomeFace({ isActive }) {
  const panelRef = useRef(null);
  const sec0Ref = useRef(null); // top — overview
  const sec1Ref = useRef(null); // after What Is — Reality vs Alternate
  const sec2Ref = useRef(null); // after Core Mechanic — object sync
  const sec3Ref = useRef(null); // after Puzzle Examples — room / level
  const sec4Ref = useRef(null); // after Puzzle Design — architecture
  const sec5Ref = useRef(null); // after Technical Architecture — art / Yves
  const activeSectionRef = useRef(0);

  const handleScroll = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const triggerY = panel.getBoundingClientRect().top + panel.clientHeight * 0.4;
    const markers = [sec0Ref, sec1Ref, sec2Ref, sec3Ref, sec4Ref, sec5Ref];
    let active = 0;
    markers.forEach((ref, i) => {
      if (ref.current && ref.current.getBoundingClientRect().top <= triggerY) active = i;
    });
    if (active !== activeSectionRef.current) {
      activeSectionRef.current = active;
      window.dispatchEvent(new CustomEvent("echoes:section", { detail: active }));
    }
  }, []);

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

      {/* Hero area — WebGL FacePlane renders behind this */}
      <div style={{ flex: "0 0 55%", pointerEvents: "none" }} />

      {/* Scrollable content panel */}
      <div
        ref={panelRef}
        className="eof-scroll"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 28px 40px",
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.88) 28%)",
        }}
        onScroll={handleScroll}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >

        {/* image 0 — overview */}
        <div ref={sec0Ref} />

        <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.2em", textTransform: "uppercase", margin: "0 0 3px 0" }}>
          First-Person Puzzle Game · Unreal Engine 5 · Solo Developer
        </p>
        <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.22)", letterSpacing: "0.15em", textTransform: "uppercase", margin: "0 0 8px 0" }}>
          Diploma Vertical Slice — Pulse College, 2025–2026
        </p>
        <h2 style={{ fontSize: "26px", fontWeight: "700", margin: "0 0 10px 0", letterSpacing: "-0.5px" }}>
          Echoes of Home
        </h2>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {["UE5", "Blueprints", "Level Design", "Puzzle Design", "Solo Developer"].map((t) => (
            <span key={t} style={{
              fontSize: "10px",
              padding: "3px 9px",
              borderRadius: "99px",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "rgba(255,255,255,0.45)",
            }}>
              {t}
            </span>
          ))}
        </div>

        <hr style={S.divider} />

        {/* ── What Is Echoes of Home? ── */}
        <p style={S.sectionTitle}>What Is Echoes of Home?</p>
        <p style={S.body}>
          A non-combat first-person puzzle game set in a decaying Breton manor. You inherit
          prototype glasses that let you toggle between two physically separate versions of
          the same space — the abandoned present and a pristine past — and use the difference
          between them to solve spatial puzzles.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          No combat. No fail states. No resource management. The only challenge is spatial
          reasoning across two simultaneous realities.
        </p>

        {/* image 1 — Reality vs Alternate (same room, two states) */}
        <SectionTrigger sectionRef={sec1Ref} caption="Reality vs Alternate — same room, two states" />

        {/* ── The Design Problem ── */}
        <p style={S.sectionTitle}>The Design Problem</p>
        <p style={{
          fontSize: "13px",
          fontStyle: "italic",
          color: "rgba(255,255,255,0.5)",
          margin: "0 0 10px 0",
          lineHeight: 1.5,
        }}>
          "What if seeing the past was a tool, not a cutscene?"
        </p>
        <p style={S.body}>
          Most games that let you shift between time periods use it cinematically — a reveal,
          a transition, a moment. The design question behind Echoes of Home was mechanical:
          what happens if that shift is something you do constantly, mid-puzzle, as your
          primary verb?
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          The answer forced every other decision. If the toggle is a verb, the two dimensions
          need genuinely different geometry — not a visual filter over the same space. If
          geometry differs, doors and paths can be open in one and blocked in the other.
          The setting — a Breton manor, L'Ankou mythology — was chosen because it fit the
          aesthetic. The design principle throughout: geometry exists to serve puzzle
          requirements, not the other way around.
        </p>

        <div style={{
          marginTop: "12px",
          padding: "10px 14px",
          borderRadius: "6px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}>
          <p style={{ ...S.sectionTitle, margin: "0 0 6px 0" }}>Primary References</p>
          <p style={{ ...S.body, fontSize: "11px" }}>
            <span style={{ color: "rgba(255,255,255,0.55)", fontWeight: "600" }}>Portal</span>
            {" — mechanic clarity, teach-through-play · "}
            <span style={{ color: "rgba(255,255,255,0.55)", fontWeight: "600" }}>Outer Wilds</span>
            {" — environmental storytelling · "}
            <span style={{ color: "rgba(255,255,255,0.55)", fontWeight: "600" }}>Edith Finch</span>
            {" — first-person intimacy"}
          </p>
        </div>

        <hr style={S.divider} />

        {/* ── Core Mechanic ── */}
        <p style={S.sectionTitle}>The Core Mechanic: Dimensional Toggle</p>
        <p style={S.body}>
          The toggle is implemented as two completely separate physical geometries — not
          toggled visibility.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px", margin: "10px 0" }}>
          <div style={{
            padding: "10px 14px",
            borderRadius: "6px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(180,210,255,0.04)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: "600", color: "rgba(180,210,255,0.65)", margin: "0 0 3px 0" }}>
              Reality · Z = 0
            </p>
            <p style={{ ...S.body, fontSize: "11px" }}>
              Cold, decayed, 2025. The player&apos;s body always collides with Reality geometry only.
            </p>
          </div>
          <div style={{
            padding: "10px 14px",
            borderRadius: "6px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,210,120,0.04)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: "600", color: "rgba(255,210,120,0.65)", margin: "0 0 3px 0" }}>
              Alternate · Z = −10,000 units
            </p>
            <p style={{ ...S.body, fontSize: "11px" }}>
              Warm, intact, historically furnished. All interactive objects live here.
            </p>
          </div>
        </div>

        <p style={S.body}>
          A secondary camera mirrors the player&apos;s exact position 10,000 units below. A
          post-process material blends both views based on toggle state. Objects moved in
          Alternate synchronise their position to Reality immediately.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Visibility toggling would mean both dimensions share the same spatial layout.
          Separate geometry means a wall can exist in Alternate but not in Reality — that
          difference is the entire design space. Every puzzle lives in the gap between the
          two layouts.
        </p>

        {/* image 2 — object synchronisation across dimensions */}
        <SectionTrigger sectionRef={sec2Ref} caption="Object synchronisation across dimensions" />

        {/* ── Puzzles in Practice ── */}
        <p style={S.sectionTitle}>Puzzles in Practice</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <PuzzleCard
            roomName="Bookshelf Room — reading the past state"
            walkthrough="Three bookshelves, objects out of place. Yves explains that everything has a designated spot. Toggling to Past vision reveals the correct arrangement. The player carries each object back — once all three are placed, the door opens. The toggle is purely informational: gather evidence in one dimension, act in the other."
          />
          <PuzzleCard
            roomName="Debris Room — decoding a hidden message"
            walkthrough="Three pressure plates and one cube, with debris blocking the far wall. The rubble reads as collapse — until the player walks around it and toggles Past vision. The former wall reappears, a combination written on it. The player places the cube and themselves on the correct plates. The solution was always there — just not in the dimension you start in."
          />
        </div>

        <hr style={S.divider} />

        {/* ── Object Interaction ── */}
        <p style={S.sectionTitle}>Object Interaction</p>
        <p style={S.body}>
          All interactive objects use a single carry system: pick up and place at cursor
          position. Control is high and placement precise — the player is always deliberately
          positioning an object, never coaxing it.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Object size communicates interactability before the player touches anything.
          Custom Depth Stencil outlines (value 1 for interactable, value 2 for clues)
          reinforce this in-world without HUD elements. Players absorb the visual language
          passively across the first two rooms.
        </p>

        {/* image 3 — room / level layouts */}
        <SectionTrigger sectionRef={sec3Ref} caption="Vertical slice — room layouts" />

        {/* ── Puzzle Design ── */}
        <p style={S.sectionTitle}>Puzzle Design</p>
        <p style={S.body}>
          Every puzzle is built around a single "What if" question before any geometry is
          touched. The room is designed backwards from a constraint — not forwards from a
          room shape.
        </p>

        <p style={{ ...S.sectionTitle, marginTop: "14px" }}>Worked Example: Debris Room</p>
        <div style={{
          padding: "12px 14px",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}>
          <p style={{ ...S.body, fontSize: "11px" }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "600" }}>What if · </span>
            The solution only exists in the past — and the player has to recognise that
            the present is actively hiding it?
          </p>
          <p style={{ ...S.body, fontSize: "11px" }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "600" }}>Geometry · </span>
            A collapsed wall becomes debris. The pressure plate combination is written on
            that wall — only visible in Past vision, only readable from the far side of
            the collapse. The player must navigate through Reality, around the rubble, to
            reach the vantage point that makes the past information accessible.
          </p>
          <p style={{ ...S.body, fontSize: "11px" }}>
            <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: "600" }}>Iteration · </span>
            Early versions made the debris too ambiguous — players didn&apos;t read it as a
            former wall, so the hidden code felt arbitrary. The fix: adding architectural
            remnants (moulding fragments, plaster dust) to make the collapse legible
            without a hint system. A clue must feel fair in retrospect.
          </p>
        </div>

        <p style={{ ...S.sectionTitle, marginTop: "14px" }}>Progression Through the Wing</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            ["Inner Wall Room", "Geometry differs between dimensions. Teaches that the two layouts are genuinely separate."],
            ["Scorched Room", "Reality geometry is partially collapsed. Teaches navigation through Reality gaps to reach Alternate objects."],
            ["Debris Room", "Carry system introduced. Teaches precision placement and reading past information."],
            ["Yves' Study", "Combined mechanics. No new concepts — the challenge is applying everything together."],
          ].map(([room, desc]) => (
            <div key={room} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <p style={{
                fontSize: "10px",
                fontWeight: "600",
                color: "rgba(255,255,255,0.45)",
                margin: 0,
                flexShrink: 0,
                minWidth: "100px",
                paddingTop: "3px",
              }}>
                {room}
              </p>
              <p style={{ ...S.body, fontSize: "11px", margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* image 4 — technical architecture */}
        <SectionTrigger sectionRef={sec4Ref} caption="Technical architecture overview" />

        {/* ── Technical Architecture ── */}
        <p style={S.sectionTitle}>Technical Architecture</p>
        <p style={{ ...S.body, marginBottom: "10px" }}>
          Built entirely in Blueprints, no C++. Interface-driven design throughout — no
          direct Blueprint casting anywhere in the codebase.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}>
          <SystemCard
            name="BP_DimensionSyncManager"
            description="Singleton registering all paired object pairs. Propagates Alternate position changes to Reality via ObjectID."
          />
          <SystemCard
            name="DimensionalObjectComponent"
            description="Attached to every interactive object. Stores ObjectID and paired reference; handles physics state switching between dimensions."
          />
          <SystemCard
            name="MPC_DeviceData"
            description="Material Parameter Collection driving the full post-process stack. DeviceActive (0.0 / 1.0) controls which dimension renders. Per-dimension colour grading applied on each camera — SceneCapture2D does not inherit PPV settings."
          />
          <SystemCard
            name="BPI_Dialogue / BPI_Interactable / BPI_YvesMovement"
            description="Interface layer for all NPC and interactable communication. Direct casting to concrete Blueprint classes was treated as an architectural violation throughout."
          />
          <SystemCard
            name="BP_LogicGate"
            description="Solved-state locking with per-instance InputID, wired to BP_CompletionLight. Instance-editable without subclassing — one Blueprint handles every pressure plate gate."
          />
        </div>

        <p style={S.sectionTitle}>Key Decisions</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <div style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: "600", color: "rgba(255,255,255,0.7)", margin: "0 0 4px 0" }}>
              Interface-driven design scales under iteration
            </p>
            <p style={{ ...S.body, fontSize: "11px" }}>
              Swapping Yves' movement system mid-development required zero changes to external
              callers — nothing was casting directly to BP_Yves. Late-stage refactors didn't
              cascade.
            </p>
          </div>
          <div style={{
            padding: "12px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
          }}>
            <p style={{ fontSize: "11px", fontWeight: "600", color: "rgba(255,255,255,0.7)", margin: "0 0 4px 0" }}>
              Glasses teleportation → view-only + deferred mechanic
            </p>
            <p style={{ ...S.body, fontSize: "11px" }}>
              The first prototype teleported the player into the Past when the glasses were
              worn. It worked — but front-loaded the most complex mechanic before the player
              had any spatial understanding of the manor. Separated into view-only (glasses)
              and full teleportation as its own system, planned for the second wing.
            </p>
          </div>
        </div>

        <hr style={S.divider} />

        {/* ── What I Built vs What I Designed ── */}
        <p style={S.sectionTitle}>What I Built vs What I Designed</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            ["Designed", "All puzzle layouts, mechanic rules, progression structure, dialogue"],
            ["Implemented", "All Blueprint systems, material setup, dual-camera rendering pipeline, NPC behaviour"],
            ["Art", "Yves character model (Blender → Mixamo → UE5 full pipeline), level blockout geometry"],
            ["External", "Megascans / Fab environment assets, Mixamo base rig"],
          ].map(([label, desc]) => (
            <div key={label} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <p style={{
                fontSize: "10px",
                fontWeight: "600",
                color: "rgba(255,255,255,0.28)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                margin: 0,
                flexShrink: 0,
                minWidth: "80px",
                paddingTop: "2px",
              }}>
                {label}
              </p>
              <p style={{ ...S.body, fontSize: "11px", margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* image 5 — art direction / Yves character */}
        <SectionTrigger sectionRef={sec5Ref} caption="Yves character — full pipeline" />

        {/* ── Art Direction ── */}
        <p style={S.sectionTitle}>Art Direction</p>
        <p style={S.body}>
          Cel-shaded with crosshatching. Alternate is warm and readable; Reality is cold,
          desaturated, and quieter — so players naturally orient toward Alternate for
          information and action without being told to.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          Custom Depth Stencil outlines provide in-world affordance without HUD clutter:
          value 1 for interactable objects, value 2 for clue objects. Players learn the
          visual language passively across the first two rooms.
        </p>
        <p style={{ ...S.body, marginTop: "10px" }}>
          The Yves character model went through a full pipeline: blockout in Blender →
          Mixamo rigging → retopology → baking → Substance Painter → UE5. UV maps merged
          across logical groups to stay within the 8-map limit.
        </p>

        <hr style={S.divider} />

        {/* ── Reflection ── */}
        <p style={S.sectionTitle}>Reflection</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            ["Mechanic-first is the only way", "The puzzles that work best were designed backwards from a \"What if\" question. The ones that required the most iteration were designed forwards from a room shape."],
            ["Interface-driven architecture scales under iteration", "Enforcing BPI communication from day one meant late-stage refactors didn't cascade. The architecture paid for itself multiple times over."],
            ["Separate geometry is a design solution", "The instinct was to treat the two dimensions as visibility-toggled versions of the same space. Committing to physically separate geometry unlocked the entire puzzle design space."],
            ["Scope discipline made the project shippable", "Cutting the crystal echo system, timed sequences, and inventory management sharpened the vertical slice. The cut features are documented — post-diploma work, not abandoned ideas."],
          ].map(([title, body]) => (
            <div key={title}>
              <p style={{ fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.75)", margin: "0 0 3px 0" }}>
                {title}
              </p>
              <p style={{ ...S.body, fontSize: "11px" }}>{body}</p>
            </div>
          ))}
        </div>

        <hr style={S.divider} />

        {/* ── Project Details ── */}
        <p style={S.sectionTitle}>Project Details</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "20px" }}>
          {[
            ["Engine", "Unreal Engine 5, Blueprints only"],
            ["Timeline", "October 2025 – May 2026, solo"],
            ["Vertical slice", "~20–30 minutes of gameplay"],
            ["Rooms shipped", "7"],
            ["Blueprints authored", "15+"],
            ["Tools", "Blender · Substance Painter · Krita · Figma · Notion · GitHub + LFS"],
          ].map(([label, value]) => (
            <div key={label} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <p style={{
                fontSize: "9px",
                fontWeight: "600",
                color: "rgba(255,255,255,0.28)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                margin: 0,
                flexShrink: 0,
                minWidth: "100px",
                paddingTop: "2px",
              }}>
                {label}
              </p>
              <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)", margin: 0 }}>{value}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href={ITCH_URL || "#"}
          target="_blank"
          rel="noopener noreferrer"
          onClick={!ITCH_URL ? (e) => e.preventDefault() : undefined}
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
            opacity: ITCH_URL ? 1 : 0.4,
            cursor: ITCH_URL ? "pointer" : "default",
          }}
          onMouseEnter={(e) => {
            if (ITCH_URL) {
              e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.06)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
          }}
        >
          {ITCH_URL ? "↗ Play on itch.io" : "— Build coming soon"}
        </a>

      </div>
    </div>
  );
}
