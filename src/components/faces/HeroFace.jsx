export default function HeroFace({ isActive }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
        padding: '40px',
        textAlign: 'center',
        gap: '16px',
      }}
    >
      <h1
        style={{
          fontSize: '52px',
          fontWeight: '700',
          letterSpacing: '-2px',
          lineHeight: 1.1,
          margin: 0,
        }}
      >
        Tanguy
      </h1>
      <p
        style={{
          fontSize: '16px',
          color: 'rgba(255,255,255,0.5)',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          margin: 0,
        }}
      >
        Game Dev · Web Dev
      </p>
      <p
        style={{
          fontSize: '12px',
          color: 'rgba(255,255,255,0.25)',
          marginTop: '32px',
          letterSpacing: '0.15em',
        }}
      >
        ← navigate →
      </p>
    </div>
  )
}
