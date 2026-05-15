import SKULL_BG from '../assets/place-details.jpeg'

export default function Navbar() {
  return (
    <>
      {/* Skull background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `url(${SKULL_BG})`,
        backgroundSize: 'contain', backgroundRepeat: 'repeat', opacity: 0.18
      }} />

      {/* Navbar */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 24px',
        background: 'rgba(11,14,17,0.85)',
        borderBottom: '1px solid var(--line)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.06em', color: 'var(--fg)' }}>
            DEADLINE
          </div>
          <div style={{ fontSize: '0.65rem', color: 'var(--muted)', letterSpacing: '0.08em' }}>
            LIFE'S SHORT. TRAVEL NOW.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ color: 'var(--muted)', fontSize: '0.875rem', cursor: 'pointer' }}>My Bids</span>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'var(--brand)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem', fontWeight: 700, color: 'white'
          }}>K</div>
        </div>
      </nav>
    </>
  )
}