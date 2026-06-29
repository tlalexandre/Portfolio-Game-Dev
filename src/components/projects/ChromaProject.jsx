import { useState } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'
import VideoGallery from '../media/VideoGallery'
import ColourAbilityDiagram from '../diagrams/ColourAbilityDiagram'
import ChromaRoomDiagram from '../diagrams/ChromaRoomDiagram'

const CLIPS = [
  { src: '/videos/chroma-colors.mp4',    poster: '/videos/chroma-colors.jpg',    label: 'Colour Mechanic', caption: 'Core colour-shift mechanic — geometry solidifies or phases as the player cycles states.' },
  { src: '/videos/chroma-gym.mp4',       poster: '/videos/chroma-gym.jpg',       label: 'Movement Gym',    caption: 'Movement test gym — tuning traversal feel against the colour-state constraint.' },
  { src: '/videos/chroma-awakening.mp4', poster: '/videos/chroma-awakening.jpg', label: 'Awakening Level',  caption: 'An early built level applying the mechanic to a full spatial-reasoning sequence.' },
]

const TABS = [
  { id: 'overview',  label: 'Overview'  },
  { id: 'mechanic',  label: 'Mechanic'  },
  { id: 'design',    label: 'Design'    },
  { id: 'technical', label: 'Technical' },
  { id: 'art',       label: 'Art'       },
]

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
          2D Platformer · UE5 · Movement Mechanic
        </p>
        <p style={{ fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, margin: 0 }}>
          "Absorb the colours you touch — each one a new way to move."
        </p>
      </div>

      <div>
        <p style={S.label}>What It Is</p>
        <p style={S.body}>
          A 2D platformer built in Unreal Engine 5. You play as a fallen colour knight who
          absorbs the colours he touches — and each colour grants a different movement ability
          to overcome the obstacles ahead.
        </p>
        <p style={{ ...S.body, marginTop: '10px' }}>
          The goal: restore the balance between the world's colours, and bring Black back to
          reason.
        </p>
      </div>

      <div>
        <p style={S.label}>References</p>
        <p style={{ ...S.body, fontSize: '12px' }}>
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: '600' }}>Celeste</span>
          {' — expressive movement · '}
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: '600' }}>Ghostrunner</span>
          {' — flow & speed · '}
          <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: '600' }}>Nine Sols</span>
          {' — 2D craft'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {[
          ['6',    'Colours'],
          ['5',    'Abilities defined'],
          ['100%', 'Native UE5 assets'],
        ].map(([val, lbl]) => (
          <div key={lbl} style={{ ...S.card, textAlign: 'center' }}>
            <p style={{ fontSize: '24px', fontWeight: '700', margin: '0 0 2px', letterSpacing: '-0.5px' }}>{val}</p>
            <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>{lbl}</p>
          </div>
        ))}
      </div>

      <div>
        <p style={S.label}>Skills Demonstrated</p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['Mechanic prototyping', 'Movement design', 'Systems design', 'Level design', 'Colour & light as language'].map(s => (
            <span key={s} style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.45)' }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function MechanicSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>Colour Is Movement</p>
        <p style={S.body}>
          Touching a coloured surface grants the player the ability tied to that colour. The
          whole palette is designed to work hand in hand with the core movement system — every
          colour extends how you move rather than replacing it.
        </p>
      </div>

      <ColourAbilityDiagram />

      <div>
        <p style={S.label}>Shaping the Level</p>
        <p style={S.body}>
          The player also controls the lights that paint the surfaces. Buttons move, rotate, or
          toggle lights, mirrors and platforms — letting the player route colour through a room
          and carve their own path to the exit.
        </p>
      </div>

      <hr style={S.divider} />

      <div>
        <p style={S.label}>Worked Example — The Red Room</p>
        <ChromaRoomDiagram />
      </div>
    </div>
  )
}

function DesignSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>Design Approach</p>
        <p style={{ fontSize: '14px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, margin: '0 0 10px' }}>
          Simple foundations — light and colour theory — pushed for as much depth as they can hold.
        </p>
        <p style={S.body}>
          I wanted something anyone can understand at a glance, then show how much can grow out of
          those basic rules. The aim is to make the player feel like light itself: given the tools
          to move fast through a level, and — just as importantly — to keep that speed.
        </p>
      </div>

      <div>
        <p style={S.label}>Where It's Going</p>
        <div style={{ ...S.card }}>
          <p style={{ ...S.body, fontSize: '12px' }}>
            A level timer is on the table — pushing players to chase the fastest possible solve
            for every room, turning each level into a route to optimise.
          </p>
        </div>
      </div>
    </div>
  )
}

function TechnicalSection() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <p style={S.label}>Built in Unreal</p>
        <p style={S.body}>
          The whole project is built in Unreal Engine. I deliberately used only native Unreal
          assets so the work stayed focused on how the game feels to play, rather than on how it
          looks — the mechanic and movement come first.
        </p>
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
          Simple, brutalist and minimalist — stripped back on purpose so the player reads colour
          as the core of the game, not the dressing around it.
        </p>
      </div>

      <div>
        <p style={S.label}>Where It's Going</p>
        <p style={S.body}>
          A dedicated visual identity for each colour: every colour tied to a specific shape and
          used in its own levels, potentially with a music theme that matches that colour's
          energy.
        </p>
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

export function ChromaProject({ onClose }) {
  const [tab, setTab] = useState({ id: 'overview', dir: 0 })
  const isMobile = useIsMobile()

  const switchTab = (newId) => {
    if (newId === tab.id) return
    const newIdx = TABS.findIndex(t => t.id === newId)
    const curIdx = TABS.findIndex(t => t.id === tab.id)
    setTab({ id: newId, dir: newIdx > curIdx ? 1 : -1 })
  }

  const tabButtons = TABS.map(t => {
    const active = t.id === tab.id
    return (
      <button
        key={t.id}
        onClick={() => switchTab(t.id)}
        style={{
          background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
          border: 'none',
          padding: isMobile ? '7px 14px' : '6px 16px',
          fontSize: '12px',
          fontWeight: active ? '600' : '400',
          color: active ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
          cursor: 'pointer',
          borderRadius: '6px',
          letterSpacing: '0.01em',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          transition: 'background 0.15s, color 0.15s',
        }}
        onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)' } }}
        onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)' } }}
      >
        {t.label}
      </button>
    )
  })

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
        .chroma-text::-webkit-scrollbar { width: 4px; }
        .chroma-text::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        .chroma-text::-webkit-scrollbar-track { background: transparent; }
        .chroma-text { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.1) transparent; }
      `}</style>

      {/* ── Header ── */}
      <header style={{
        height: '56px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: isMobile ? '0 16px' : '0 32px',
        gap: isMobile ? '12px' : '20px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '13px', cursor: 'pointer', padding: 0, flexShrink: 0, letterSpacing: '0.01em' }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.85)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
        >
          {isMobile ? '←' : '← Portfolio'}
        </button>

        <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />

        <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: 'rgba(255,255,255,0.85)', flexShrink: 0, letterSpacing: '-0.2px' }}>
          Chroma
        </p>

        {!isMobile && (
          <span style={{
            fontSize: '9px', padding: '3px 10px', borderRadius: '99px',
            border: '1px solid rgba(100,220,130,0.4)', color: 'rgba(100,220,130,0.75)',
            letterSpacing: '0.12em', textTransform: 'uppercase', flexShrink: 0,
          }}>
            Active · Prototype
          </span>
        )}

        {/* Tab bar — pushed to right (desktop only) */}
        {!isMobile && (
          <nav style={{ display: 'flex', gap: '2px', marginLeft: 'auto' }}>
            {tabButtons}
          </nav>
        )}
      </header>

      {/* Mobile tab strip — horizontally scrollable under the header */}
      {isMobile && (
        <nav style={{
          flexShrink: 0,
          display: 'flex',
          gap: '4px',
          padding: '8px 12px',
          overflowX: 'auto',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          background: 'rgba(0,0,0,0.2)',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
        }}>
          {tabButtons}
        </nav>
      )}

      {/* ── Content area ── */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        overflowX: 'hidden',
        overflowY: isMobile ? 'auto' : 'hidden',
        minHeight: 0,
      }}>

        {/* Left: video gallery (static across tabs) */}
        <div style={{
          width: isMobile ? '100%' : '45%',
          height: isMobile ? '320px' : 'auto',
          flexShrink: 0,
          background: 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)',
          position: 'relative',
          overflow: 'hidden',
          padding: isMobile ? '16px' : '24px',
          boxSizing: 'border-box',
        }}>
          <VideoGallery clips={CLIPS} />
        </div>

        {/* Right: tabbed text */}
        <div
          className="chroma-text"
          style={{
            flex: isMobile ? 'none' : 1,
            overflowY: isMobile ? 'visible' : 'auto',
            borderLeft: isMobile ? 'none' : '1px solid rgba(255,255,255,0.06)',
            borderTop: isMobile ? '1px solid rgba(255,255,255,0.06)' : 'none',
            padding: isMobile ? '28px 22px 56px' : '40px 52px',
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
