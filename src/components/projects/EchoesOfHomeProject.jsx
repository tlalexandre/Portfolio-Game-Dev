import { useState } from 'react'
import echoes0 from '../../assets/Echoes_Of_Home/echoes-of-home.png'
import echoes1 from '../../assets/Echoes_Of_Home/Screenshot 2026-04-04 162347.png'
import echoes3 from '../../assets/Echoes_Of_Home/Screenshot 2025-11-24 122451.png'
import echoes4 from '../../assets/Echoes_Of_Home/Screenshot 2025-12-27 112249.png'
import echoes5 from '../../assets/Echoes_Of_Home/Screenshot 2026-04-17 154559.png'

const ITCH_URL = null

const TABS = [
  { id: 'overview',  label: 'Overview'  },
  { id: 'mechanic',  label: 'Mechanic'  },
  { id: 'design',    label: 'Design'    },
  { id: 'technical', label: 'Technical' },
  { id: 'art',       label: 'Art'       },
]

const TAB_IMAGES = {
  overview:  echoes0,
  mechanic:  echoes1,
  design:    echoes3,
  technical: echoes4,
  art:       echoes5,
}

const S = {
  label: {
    fontSize: '9px',
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
    fontWeight: '600',
    margin: '0 0 8px 0',
  },
  body: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 1.75,
    margin: 0,
  },
  card: {
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.08)',
    background: 'rgba(255,255,255,0.03)',
  },
  divider: {
    height: '1px',
    background: 'rgba(255,255,255,0.07)',
    margin: '18px 0',
    border: 'none',
  },
}

// ─── SECTION COMPONENTS ────────────────────────────────────────────────────

function OverviewSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <div>
        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 6px' }}>
          Non-Combat First-Person Puzzle · Diploma Vertical Slice · Pulse College 2025–2026
        </p>
        <p style={{ fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, margin: 0 }}>
          "A puzzle game where the solution exists in a dimension you can't always see"
        </p>
      </div>

      <div>
        <p style={S.label}>What It Is</p>
        <p style={S.body}>
          A decaying Breton manor. Prototype glasses that toggle between two physically
          separate versions of the same space — the abandoned present and a pristine past.
          The difference between them is the puzzle.
        </p>
        <p style={{ ...S.body, marginTop: '10px' }}>
          No combat. No fail states. No resource management. The only challenge is spatial
          reasoning across two simultaneous realities.
        </p>
      </div>

      <div>
        <p style={S.label}>The Design Question</p>
        <p style={{ ...S.body, fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', marginBottom: '8px' }}>
          "What if seeing the past was a tool, not a cutscene?"
        </p>
        <p style={S.body}>
          Most games use time-shift cinematically. Here it's a verb — used constantly,
          mid-puzzle. That constraint forced every other decision: separate geometry,
          causal object sync, mechanic-first level design.
        </p>
      </div>

      <div>
        <p style={S.label}>References</p>
        <p style={{ ...S.body, fontSize: '12px' }}>
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: '600' }}>Portal</span>
          {' — mechanic clarity, teach-through-play · '}
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: '600' }}>Outer Wilds</span>
          {' — environmental storytelling · '}
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: '600' }}>Edith Finch</span>
          {' — first-person intimacy'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {[
          ['7',    'Rooms shipped'],
          ['15+',  'Blueprints'],
          ['~25m', 'Playtime'],
        ].map(([val, lbl]) => (
          <div key={lbl} style={{ ...S.card, textAlign: 'center' }}>
            <p style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 2px', letterSpacing: '-0.5px' }}>{val}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>{lbl}</p>
          </div>
        ))}
      </div>

      {ITCH_URL && (
        <a
          href={ITCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '10px 20px', borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.25)',
            color: '#fff', fontSize: '13px', fontWeight: '600',
            textDecoration: 'none', background: 'rgba(255,255,255,0.06)',
            alignSelf: 'flex-start',
          }}
        >
          ↗ Play on itch.io
        </a>
      )}
    </div>
  )
}

function MechanicSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>How the Toggle Works</p>
        <p style={S.body}>
          Two completely separate physical geometries — not toggled visibility. A secondary
          camera mirrors the player's exact position 10,000 units below. A post-process
          material blends both views. Objects moved in Alternate synchronise to Reality
          immediately.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ ...S.card, border: '1px solid rgba(180,210,255,0.14)', background: 'rgba(180,210,255,0.04)' }}>
          <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(180,210,255,0.75)', margin: '0 0 4px' }}>Reality · Z = 0</p>
          <p style={{ ...S.body, fontSize: '12px' }}>Cold, decayed, 2025. The player's body always collides with Reality geometry only.</p>
        </div>
        <div style={{ ...S.card, border: '1px solid rgba(255,210,120,0.14)', background: 'rgba(255,210,120,0.04)' }}>
          <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,210,120,0.75)', margin: '0 0 4px' }}>Alternate · Z = −10,000 units</p>
          <p style={{ ...S.body, fontSize: '12px' }}>Warm, intact, historically furnished. All interactive objects live here.</p>
        </div>
      </div>

      <div>
        <p style={S.label}>Why Separate Geometry?</p>
        <p style={S.body}>
          Visibility toggling means both dimensions share the same spatial layout. Separate
          geometry means a wall can exist in Alternate but not in Reality — a path can be
          open in one and sealed in the other. Every puzzle lives in that gap.
        </p>
      </div>

      <hr style={S.divider} />

      <div>
        <p style={S.label}>Puzzles in Practice</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={S.card}>
            <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.8)', margin: '0 0 5px' }}>Bookshelf Room</p>
            <p style={{ ...S.body, fontSize: '12px' }}>
              Objects out of place. Toggling to Past vision reveals the correct arrangement.
              Gather evidence in one dimension, act in the other.
            </p>
          </div>
          <div style={S.card}>
            <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.8)', margin: '0 0 5px' }}>Debris Room</p>
            <p style={{ ...S.body, fontSize: '12px' }}>
              Rubble hides a former wall. Toggling from the other side of the collapse
              reveals a combination code written there in the past. The solution was always
              there — just not in the dimension you start in.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DesignSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>Method</p>
        <p style={{ fontSize: '14px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, margin: '0 0 10px' }}>
          Every puzzle starts with a "What if" — not a room shape.
        </p>
        <p style={S.body}>
          The room is designed backwards from a constraint. Puzzles that required the most
          iteration were ones where geometry came first.
        </p>
      </div>

      <div>
        <p style={S.label}>Worked Example — Debris Room</p>
        <div style={{ ...S.card, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p style={{ ...S.body, fontSize: '12px' }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: '700' }}>What if · </span>
            The solution only exists in the past — and the player has to recognise the
            present is actively hiding it?
          </p>
          <p style={{ ...S.body, fontSize: '12px' }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: '700' }}>Geometry · </span>
            A collapsed wall becomes debris. The pressure plate combination is written on
            it — visible in Past vision only, readable only from the far side of the
            collapse. The player must navigate through Reality around the rubble first.
          </p>
          <p style={{ ...S.body, fontSize: '12px' }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: '700' }}>Iteration · </span>
            Players didn't read debris as a former wall — the code felt arbitrary. Fixed
            with architectural remnants (moulding, plaster dust). A clue must feel fair
            in retrospect.
          </p>
        </div>
      </div>

      <div>
        <p style={S.label}>Progression Through the Wing</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            ['Inner Wall Room', 'Teaches that the two layouts are genuinely separate geometry.'],
            ['Scorched Room',   'Teaches navigation through Reality gaps to reach Alternate objects.'],
            ['Debris Room',     'Carry system + reading past information as a puzzle clue.'],
            ["Yves' Study",     'No new concepts — applying everything together.'],
          ].map(([room, desc]) => (
            <div key={room} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <p style={{ fontSize: '11px', fontWeight: '600', color: 'rgba(255,255,255,0.5)', margin: 0, flexShrink: 0, minWidth: '112px', paddingTop: '2px' }}>
                {room}
              </p>
              <p style={{ ...S.body, fontSize: '12px', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p style={S.label}>Structure Rules</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {[
            'One new concept per puzzle, introduced in isolation',
            'Next puzzle combines it with one concept already learned',
            'Information Layer (text in Alternate) hints at the shape — never the solution',
            'No timers, no fail states — difficulty is purely spatial reasoning',
          ].map((rule, i) => (
            <p key={i} style={{ ...S.body, fontSize: '12px', display: 'flex', gap: '8px' }}>
              <span style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0 }}>—</span>
              {rule}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

function TechnicalSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>Architecture</p>
        <p style={S.body}>
          Blueprints only, no C++. Interface-driven design throughout — no direct Blueprint
          casting anywhere in the codebase. Every system depends on interfaces, not concrete
          classes.
        </p>
      </div>

      <div>
        <p style={S.label}>Core Systems</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            ['BP_DimensionSyncManager',      'Singleton registering all paired objects. Propagates Alternate position changes to Reality via ObjectID.'],
            ['DimensionalObjectComponent',   'Attached to every interactive object. Handles physics state switching — simulating in Alternate, static in Reality.'],
            ['MPC_DeviceData',               'Material Parameter Collection driving the full post-process stack. DeviceActive (0/1) controls which dimension renders. Per-camera colour grading — SceneCapture2D does not inherit PPV settings.'],
            ['BPI_Dialogue / BPI_Interactable', 'Interface layer for all NPC and interactable communication. Direct Blueprint casting treated as an architectural violation.'],
            ['BP_LogicGate',                 'Solved-state locking with per-instance InputID, wired to BP_CompletionLight. One Blueprint handles every pressure plate gate — instance-editable without subclassing.'],
          ].map(([name, desc]) => (
            <div key={name} style={{ padding: '9px 14px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
              <p style={{ fontSize: '11px', fontWeight: '600', color: 'rgba(255,255,255,0.6)', margin: '0 0 3px', fontFamily: 'monospace' }}>{name}</p>
              <p style={{ ...S.body, fontSize: '11px', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p style={S.label}>Key Decisions</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={S.card}>
            <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.8)', margin: '0 0 5px' }}>
              Interface-driven design scales under iteration
            </p>
            <p style={{ ...S.body, fontSize: '12px' }}>
              Swapping Yves' movement system mid-development required zero changes to
              external callers — nothing cast directly to BP_Yves. Late refactors didn't
              cascade.
            </p>
          </div>
          <div style={S.card}>
            <p style={{ fontSize: '12px', fontWeight: '600', color: 'rgba(255,255,255,0.8)', margin: '0 0 5px' }}>
              Glasses teleportation → view-only + deferred mechanic
            </p>
            <p style={{ ...S.body, fontSize: '12px' }}>
              First prototype teleported the player into the Past. Front-loaded the most
              complex mechanic before spatial understanding was established. Separated into
              view-only (glasses) and full teleportation (planned for the second wing).
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ArtSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>Art Direction</p>
        <p style={S.body}>
          Cel-shaded with crosshatching. Alternate is warm and readable; Reality is cold,
          desaturated, and quieter — players naturally orient toward Alternate for
          information and action without being told to.
        </p>
        <p style={{ ...S.body, marginTop: '10px' }}>
          Custom Depth Stencil outlines provide in-world affordance without HUD clutter:
          value 1 for interactable objects, value 2 for clues. Players absorb the visual
          language passively across the first two rooms.
        </p>
      </div>

      <div>
        <p style={S.label}>Yves — Character Pipeline</p>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
          {['Blender blockout', 'Mixamo rig', 'Retopology', 'UV merge', 'Baking', 'Substance Painter', 'UE5'].map((step, i, arr) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', padding: '3px 9px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}>
                {step}
              </span>
              {i < arr.length - 1 && <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '11px' }}>→</span>}
            </div>
          ))}
        </div>
        <p style={{ ...S.body, fontSize: '12px', marginTop: '8px' }}>
          UV maps merged across logical groups to stay within the 8-map limit.
        </p>
      </div>

      <hr style={S.divider} />

      <div>
        <p style={S.label}>What I Built vs What I Designed</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            ['Designed',    'All puzzle layouts, mechanic rules, progression structure, dialogue'],
            ['Implemented', 'All Blueprint systems, material setup, dual-camera pipeline, NPC behaviour'],
            ['Art',         'Yves character model (full pipeline above), level blockout geometry'],
            ['External',    'Megascans / Fab environment assets, Mixamo base rig'],
          ].map(([lbl, desc]) => (
            <div key={lbl} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <p style={{ fontSize: '10px', fontWeight: '600', color: 'rgba(255,255,255,0.28)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0, flexShrink: 0, minWidth: '90px', paddingTop: '2px' }}>
                {lbl}
              </p>
              <p style={{ ...S.body, fontSize: '12px', margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...S.card, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <p style={{ ...S.label, margin: 0 }}>Reflection</p>
        {[
          'Mechanic-first is the only way — puzzles designed backwards from a constraint work; ones designed from a room shape iterate more.',
          'Interface-driven architecture pays for itself — BPI communication meant late refactors never cascaded into unrelated systems.',
          'Separate geometry is a design solution — committing to physically separate layouts unlocked the entire puzzle design space.',
        ].map((text, i) => (
          <p key={i} style={{ ...S.body, fontSize: '12px', margin: 0 }}>
            <span style={{ color: 'rgba(255,255,255,0.25)' }}>— </span>{text}
          </p>
        ))}
      </div>
    </div>
  )
}

const TAB_CONTENT = {
  overview:  OverviewSection,
  mechanic:  MechanicSection,
  design:    DesignSection,
  technical: TechnicalSection,
  art:       ArtSection,
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────

export function EchoesOfHomeProject({ onClose }) {
  const [tab, setTab] = useState({ id: 'overview', dir: 0 })

  const switchTab = (newId) => {
    if (newId === tab.id) return
    const newIdx = TABS.findIndex(t => t.id === newId)
    const curIdx = TABS.findIndex(t => t.id === tab.id)
    setTab({ id: newId, dir: newIdx > curIdx ? 1 : -1 })
  }

  const Content = TAB_CONTENT[tab.id]

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: '#0a0a12',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <style>{`
        @keyframes slideInRight { from { transform: translateX(36px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideInLeft  { from { transform: translateX(-36px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .eof-text-col::-webkit-scrollbar { width: 4px; }
        .eof-text-col::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        .eof-text-col::-webkit-scrollbar-track { background: transparent; }
        .eof-text-col { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.1) transparent; }
      `}</style>

      {/* ── Header ── */}
      <header style={{
        height: '56px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '0 32px',
        gap: '20px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(0,0,0,0.3)',
      }}>
        {/* Back */}
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '13px', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0, letterSpacing: '0.01em' }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.85)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
        >
          ← Portfolio
        </button>

        <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />

        <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: 'rgba(255,255,255,0.85)', flexShrink: 0, letterSpacing: '-0.2px' }}>
          Echoes of Home
        </p>

        {/* Tab bar — pushed to right */}
        <nav style={{ display: 'flex', gap: '2px', marginLeft: 'auto' }}>
          {TABS.map(t => {
            const active = t.id === tab.id
            return (
              <button
                key={t.id}
                onClick={() => switchTab(t.id)}
                style={{
                  background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: 'none',
                  padding: '6px 16px',
                  fontSize: '12px',
                  fontWeight: active ? '600' : '400',
                  color: active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
                  cursor: 'pointer',
                  borderRadius: '6px',
                  letterSpacing: '0.01em',
                  transition: 'background 0.15s, color 0.15s',
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)' } }}
              >
                {t.label}
              </button>
            )
          })}
        </nav>
      </header>

      {/* ── Content area ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* Image column — all images stacked, only active one visible */}
        <div style={{ width: '45%', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
          {Object.entries(TAB_IMAGES).map(([tabId, src]) => (
            <img
              key={tabId}
              src={src}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: tabId === tab.id ? 1 : 0,
                transition: 'opacity 0.45s ease',
                display: 'block',
              }}
            />
          ))}
        </div>

        {/* Text column */}
        <div
          className="eof-text-col"
          style={{
            flex: 1,
            overflowY: 'auto',
            borderLeft: '1px solid rgba(255,255,255,0.06)',
            padding: '40px 52px',
            minWidth: 0,
          }}
        >
          {/* key forces remount → CSS animation fires on every tab switch */}
          <div
            key={tab.id}
            style={{
              animation: tab.dir === 0 ? 'none'
                : tab.dir > 0 ? 'slideInRight 0.25s ease'
                : 'slideInLeft 0.25s ease',
            }}
          >
            <Content />
          </div>
        </div>

      </div>
    </div>
  )
}
