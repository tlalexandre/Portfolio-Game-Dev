/**
 * Shown when the browser can't create a WebGL context (locked-down machines,
 * old devices). The 3D cube can't render, but the project overlays are plain
 * React — so this gives a clean static menu whose buttons fire `project:enter`
 * to open the very same case studies.
 */

const PROJECTS = [
  { id: 'echoes',       name: 'Echoes of Home', desc: 'First-person spatial puzzle · UE5 · diploma vertical slice' },
  { id: 'chroma',       name: 'Chroma',         desc: '2D colour-platformer · UE5 · movement mechanic' },
  { id: 'neon-defence', name: 'Neon Defence',   desc: 'Tower defence · Phaser.js · 1st place, DevGames 2023' },
  { id: 'juniper',      name: 'Wicked Wizard',  desc: 'Juniper game jam · 7-day UE5 build' },
]

const LINKS = [
  { label: 'Email',    href: 'mailto:tanguy.lalexandre@gmail.com' },
  { label: 'GitHub',   href: 'https://github.com/tlalexandre' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tanguy-l-alexandre-software-development/' },
  { label: 'itch.io',  href: 'https://banditcook.itch.io/' },
]

export default function WebGLFallback() {
  const open = (id) => window.dispatchEvent(new CustomEvent('project:enter', { detail: id }))

  return (
    <div style={{
      width: '100%',
      minHeight: '100%',
      background: '#0a0a12',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '56px 20px',
      boxSizing: 'border-box',
      overflowY: 'auto',
    }}>
      <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 28 }}>

        {/* Header */}
        <div>
          <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-1.5px', margin: 0 }}>Tanguy L'Alexandre</h1>
          <p style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: '6px 0 0' }}>
            Technical Designer · UE5 · Level Design
          </p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', fontStyle: 'italic', lineHeight: 1.6, margin: '14px 0 0' }}>
            "I design game systems and spaces that make players feel clever."
          </p>
        </div>

        {/* WebGL notice */}
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, margin: 0, padding: '10px 14px', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, background: 'rgba(255,255,255,0.02)' }}>
          This portfolio normally opens as an interactive 3D cube, but your browser
          couldn't start WebGL. Here are the projects directly:
        </p>

        {/* Projects */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {PROJECTS.map((p) => (
            <button
              key={p.id}
              onClick={() => open(p.id)}
              style={{
                all: 'unset',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                padding: '14px 16px',
                borderRadius: 10,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.03)',
                transition: 'border-color 0.15s, background 0.15s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>{p.name} →</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{p.desc}</span>
            </button>
          ))}
        </div>

        {/* Contact */}
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20 }}>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#fff' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
