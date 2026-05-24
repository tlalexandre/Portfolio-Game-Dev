export default function AboutContactFace({ isActive }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
        padding: '40px',
        gap: '32px',
      }}
    >
      {/* About — left */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', margin: 0 }}>About</h2>
        <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, margin: 0 }}>
          Chef turned developer turned game developer.
          I build interactive experiences that blend craft with code —
          whether that's a web app or a world you can get lost in.
        </p>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', alignSelf: 'stretch' }} />

      {/* Contact — right */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', margin: 0 }}>Contact</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { label: 'Email', href: 'mailto:your@email.com', text: 'your@email.com' },
            { label: 'GitHub', href: '#', text: 'github.com/you' },
            { label: 'LinkedIn', href: '#', text: 'linkedin.com/in/you' },
            { label: 'itch.io', href: '#', text: 'you.itch.io' },
          ].map(({ label, href, text }) => (
            <div key={label}>
              <p style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 2px' }}>{label}</p>
              <a
                href={href}
                style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}
              >
                {text}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
