import { CreditCard, X, AlertTriangle } from 'lucide-react'
import Navbar from '../components/Navbar'

export default function BidReviewModal({
  bidAmount, checkIn, checkOut,
  onConfirm, onCancel
}) {
  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 1
  const total = (nights * parseFloat(bidAmount || 0)).toFixed(2)

  const formatDate = (d) => d
    ? new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '—'

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', position: 'relative' }}>
      <Navbar />

      {/* Centered content */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 24px', position: 'relative', zIndex: 1
      }}>
        {/* Modal card */}
        <div className="glass-2" style={{
          borderRadius: 20, padding: '2rem',
          width: '100%', maxWidth: 480,
          border: '1px solid var(--line)'
        }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h2 style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--fg)' }}>
              Review Your Bid
            </h2>
            <button onClick={onCancel} style={{
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'var(--muted)', display: 'flex', alignItems: 'center'
            }}>
              <X size={20} />
            </button>
          </div>

          {/* Divider */}
          <div style={{ borderTop: '1px solid var(--line)', marginBottom: '1.5rem' }} />

          {/* Summary rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: '1.5rem' }}>
            {[
              { label: 'Hotel', value: 'PodShare Downtown LA' },
              { label: 'Check-in', value: formatDate(checkIn) },
              { label: 'Check-out', value: formatDate(checkOut) },
              { label: 'Nights', value: `${nights} night${nights > 1 ? 's' : ''}` },
              { label: 'Bid per night', value: `$${bidAmount}` },
              { label: 'Card', value: '•••• •••• •••• 4242' },
            ].map((row, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontSize: '0.9rem'
              }}>
                <span style={{ color: 'var(--muted)' }}>{row.label}</span>
                <span style={{ color: 'var(--fg)', fontWeight: 500 }}>{row.value}</span>
              </div>
            ))}

            {/* Total row */}
            <div style={{
              borderTop: '1px solid var(--line)', paddingTop: 12,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ color: 'var(--fg)', fontWeight: 700, fontSize: '1rem' }}>Total</span>
              <span style={{ color: '#c9a84c', fontWeight: 800, fontSize: '1.2rem' }}>${total}</span>
            </div>
          </div>

          {/* Warning box */}
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 10,
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: 12, padding: '12px 14px',
            marginBottom: '1.5rem'
          }}>
            <AlertTriangle size={16} color="var(--warning)" style={{ marginTop: 1, flexShrink: 0 }} />
            <p style={{ color: 'var(--warning)', fontSize: '0.82rem', lineHeight: 1.5 }}>
              If accepted, your card ending in <strong>4242</strong> will be charged{' '}
              <strong>${total}</strong> immediately and your booking is confirmed.
            </p>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={onCancel} className="btn-ghost"
              style={{ flex: 1, padding: '13px', fontSize: '0.95rem', borderRadius: 12 }}>
              Cancel
            </button>
            <button onClick={onConfirm} className="btn-bid"
              style={{ flex: 2, padding: '13px', fontSize: '0.95rem', borderRadius: 12 }}>
              <CreditCard size={16} />
              Confirm Bid →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}