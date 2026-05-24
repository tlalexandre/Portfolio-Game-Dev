const PROJECTS = [
  {
    name: 'Neon Defence',
    desc: '1st place — DevGames 2023',
    tags: ['Unity', 'Tower Defense'],
  },
  {
    name: 'Project TBD',
    desc: 'Coming soon',
    tags: [],
  },
]

export default function OtherProjectsFace({ isActive }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
        padding: '40px',
        gap: '16px',
      }}
    >
      <h2 style={{ fontSize: '28px', fontWeight: '700', margin: 0, letterSpacing: '-0.5px' }}>
        Other Projects
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {PROJECTS.map(p => (
          <div
            key={p.name}
            style={{
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.04)',
            }}
          >
            <p style={{ fontSize: '15px', fontWeight: '600', margin: '0 0 4px' }}>{p.name}</p>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', margin: '0 0 8px' }}>{p.desc}</p>
            <div style={{ display: 'flex', gap: '6px' }}>
              {p.tags.map(t => (
                <span key={t} style={{
                  fontSize: '10px',
                  padding: '2px 8px',
                  borderRadius: '99px',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: 'rgba(255,255,255,0.4)',
                }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
