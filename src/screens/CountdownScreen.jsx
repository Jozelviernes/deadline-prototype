import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import Navbar from '../components/Navbar'

export default function CountdownScreen({ bidAmount, onComplete, onCancel }) {
  const [seconds, setSeconds] = useState(10)

  useEffect(() => {
    if (seconds <= 0) {
      onComplete()
      return
    }
    const timer = setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const progress = (seconds / 10) * 100
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', position: 'relative' }}>
      <Navbar />

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 24px', position: 'relative', zIndex: 1
      }}>
        <div className="glass-2" style={{
          borderRadius: 20, padding: '2.5rem 2rem',
          width: '100%', maxWidth: 440,
          border: '1px solid var(--line)',
          textAlign: 'center'
        }}>

          {/* Header */}
          <p style={{ color: 'var(--muted)', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: 8 }}>
            SUBMITTING YOUR BID
          </p>
          <h2 style={{ fontWeight: 800, fontSize: '1.4rem', color: 'var(--fg)', marginBottom: 24 }}>
            Confirm or Cancel
          </h2>

          {/* Circular countdown */}
          <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 24px' }}>
            <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx="70" cy="70" r="45"
                fill="none"
                stroke="var(--line)"
                strokeWidth="6"
              />
              <circle
                cx="70" cy="70" r="45"
                fill="none"
                stroke={seconds > 3 ? '#c9a84c' : 'var(--danger)'}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.3s ease' }}
              />
            </svg>
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ fontSize: '0.9rem', marginBottom: 2 }}>⏳</span>
              <span style={{
                fontSize: '2.5rem', fontWeight: 800,
                color: seconds > 3 ? '#c9a84c' : 'var(--danger)',
                lineHeight: 1,
                transition: 'color 0.3s ease'
              }}>{seconds}</span>
            </div>
          </div>

          {/* Message */}
          <p style={{ color: 'var(--fg)', fontSize: '1rem', fontWeight: 600, marginBottom: 8 }}>
            Your bid is being submitted...
          </p>
          <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginBottom: 24 }}>
            You can cancel within <strong style={{ color: 'var(--fg)' }}>{seconds} second{seconds !== 1 ? 's' : ''}</strong>
          </p>

          {/* Bid summary */}
          <div style={{
            background: 'var(--glass)', border: '1px solid var(--line)',
            borderRadius: 12, padding: '12px 16px', marginBottom: 24,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>PodShare Downtown LA</span>
            <span style={{ color: '#c9a84c', fontWeight: 700, fontSize: '1rem' }}>${bidAmount}/night</span>
          </div>

          {/* Cancel button */}
          {seconds > 0 && (
            <button
              onClick={onCancel}
              style={{
                width: '100%', padding: '12px',
                background: 'transparent',
                border: '1px solid var(--danger)',
                borderRadius: 12, color: 'var(--danger)',
                fontSize: '0.95rem', fontWeight: 600,
                cursor: 'pointer', display: 'flex',
                alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <X size={16} />
              Cancel Bid
            </button>
          )}
        </div>
      </div>
    </div>
  )
}