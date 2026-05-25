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
    margin: '20px 0',
    border: 'none',
  },
}

export function ChromaProject({ onClose }) {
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
        padding: '0 32px',
        gap: '20px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '13px', cursor: 'pointer', padding: 0, letterSpacing: '0.01em' }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.85)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
        >
          ← Portfolio
        </button>

        <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.1)' }} />

        <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: 'rgba(255,255,255,0.85)', letterSpacing: '-0.2px' }}>
          Chroma
        </p>

        <span style={{
          marginLeft: '8px',
          fontSize: '9px', padding: '3px 10px', borderRadius: '99px',
          border: '1px solid rgba(100,220,130,0.4)', color: 'rgba(100,220,130,0.75)',
          letterSpacing: '0.12em', textTransform: 'uppercase',
        }}>
          Active · Prototype
        </span>
      </header>

      {/* ── Body ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>

        {/* Left: gradient visual */}
        <div style={{
          width: '45%',
          flexShrink: 0,
          background: 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <p style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.18)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}>
            Mechanic demo — coming soon
          </p>
          {/* bottom gradient for visual depth */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '30%', background: 'linear-gradient(to top, rgba(10,10,18,0.6), transparent)', pointerEvents: 'none' }} />
        </div>

        {/* Right: content */}
        <div
          className="chroma-text"
          style={{
            flex: 1,
            overflowY: 'auto',
            borderLeft: '1px solid rgba(255,255,255,0.06)',
            padding: '40px 52px',
            minWidth: 0,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Hook */}
            <div>
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 6px' }}>
                UE5 · Blueprints · Mechanic Prototype
              </p>
              <p style={{ fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5, margin: 0 }}>
                "[Hook — define once you have clearer words for the feel of playing Chroma]"
              </p>
            </div>

            <div>
              <p style={S.label}>The Colour System</p>
              <p style={S.body}>
                The player character shifts between three colour states. Every object in the
                world belongs to a colour channel — when your state matches, those objects
                are solid and traversable; when it doesn't, they phase out of existence.
              </p>
              <p style={{ ...S.body, marginTop: '10px' }}>
                The same space reads as a safe corridor in red and an open drop in blue.
                Switching is instant and costs nothing. The constraint is attention — you
                must build a mental map of which geometry exists in which state before
                committing to a path.
              </p>
            </div>

            <hr style={S.divider} />

            <div>
              <p style={S.label}>Design Intent</p>
              <p style={S.body}>
                A mechanic where the player's primary resource is information, not reaction
                speed. Chroma is deliberately not a twitch game — the challenge is spatial
                reasoning. A player who thinks carefully should always outperform one who
                acts quickly.
              </p>
              <p style={{ ...S.body, marginTop: '10px' }}>
                Three states was a deliberate constraint after early prototypes with five.
                More states multiplied complexity without adding depth — narrowing to three
                forced richer interactions within a tighter system.
              </p>
            </div>

            <hr style={S.divider} />

            <div>
              <p style={S.label}>Current Status</p>
              <div style={{ ...S.card }}>
                <p style={{ ...S.body, fontSize: '12px' }}>
                  Core loop proven in a prototype room. Currently designing the first full
                  level with a proper difficulty arc — a complete 5-minute experience.
                  Active development, not abandoned.
                </p>
              </div>
            </div>

            <div>
              <p style={S.label}>Skills Demonstrated</p>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['Mechanic prototyping', 'Blueprint scripting', 'Systems design', 'Iterative level design', 'Player-centred design'].map(s => (
                  <span key={s} style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.45)' }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
