import { CheckCircle, Calendar, MapPin, CreditCard, ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'

export default function ConfirmedScreen({ bidAmount, checkIn, checkOut, onReset }) {
  const formatDate = (d) => d
    ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '—'

  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 1
  const total = (nights * parseFloat(bidAmount || 0)).toFixed(2)

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', position: 'relative' }}>
      <Navbar />

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 24px', position: 'relative', zIndex: 1
      }}>
        <div className="glass-2" style={{
          borderRadius: 20, padding: '2.5rem 2rem',
          width: '100%', maxWidth: 480,
          border: '1px solid var(--line)',
          textAlign: 'center'
        }}>

          {/* Success icon */}
          <div style={{
            width: 80, height: 80, borderRadius: '50%',
            background: 'rgba(34,197,94,0.15)',
            border: '2px solid var(--success)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <CheckCircle size={40} color="var(--success)" />
          </div>

          {/* Title */}
          <h2 style={{ fontWeight: 800, fontSize: '1.6rem', color: 'var(--success)', marginBottom: 8 }}>
            Bid Submitted!
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 24, lineHeight: 1.6 }}>
            If the hotel accepts your bid, your card ending in{' '}
            <strong style={{ color: 'var(--fg)' }}>4242</strong> will be charged{' '}
            <strong style={{ color: 'var(--fg)' }}>${total}</strong> immediately
            and you'll receive a confirmation email.
          </p>

          {/* Booking summary */}
          <div style={{
            background: 'var(--glass)', border: '1px solid var(--line)',
            borderRadius: 14, padding: '1rem 1.2rem',
            marginBottom: 24, textAlign: 'left'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <MapPin size={15} color="var(--muted)" />
              <span style={{ color: 'var(--fg)', fontWeight: 600, fontSize: '0.9rem' }}>
                PodShare Downtown LA
              </span>
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Check-in', value: formatDate(checkIn) },
                { label: 'Check-out', value: formatDate(checkOut) },
                { label: 'Nights', value: `${nights} night${nights > 1 ? 's' : ''}` },
                { label: 'Bid per night', value: `$${bidAmount}` },
              ].map((row, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--muted)' }}>{row.label}</span>
                  <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{row.value}</span>
                </div>
              ))}

              <div style={{
                borderTop: '1px solid var(--line)', paddingTop: 8, marginTop: 4,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <span style={{ color: 'var(--fg)', fontWeight: 700 }}>Total if accepted</span>
                <span style={{ color: '#c9a84c', fontWeight: 800, fontSize: '1.1rem' }}>${total}</span>
              </div>
            </div>
          </div>

          {/* Payment info */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'rgba(34,197,94,0.08)',
            border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: 10, padding: '10px 14px',
            marginBottom: 24
          }}>
            <CreditCard size={15} color="var(--success)" />
            <span style={{ color: 'var(--success)', fontSize: '0.8rem' }}>
              You won't be charged unless the hotel accepts your bid
            </span>
          </div>

          {/* CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button className="btn-bid" style={{
              width: '100%', padding: '13px',
              fontSize: '0.95rem', borderRadius: 12
            }}>
              <Calendar size={16} />
              View My Bids
            </button>
            <button
              onClick={onReset}
              className="btn-ghost"
              style={{ width: '100%', padding: '13px', fontSize: '0.95rem', borderRadius: 12 }}
            >
              Browse More Hotels
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}