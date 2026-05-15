import { useState } from 'react'

import SKULL_BG from '../assets/place-details.jpeg'
import {
  MapPin, Building2, Home, DollarSign,
  CheckCircle, XCircle, CreditCard,
  RefreshCw, Shield, 
  GraduationCap, Zap, 
  ChevronLeft, ChevronRight
} from 'lucide-react'
import { format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'
import { Calendar } from '../components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover'

const HOTEL_IMG_1 = 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80'
const HOTEL_IMG_2 = 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80'

export default function ListingPage({
  bidAmount, setBidAmount,
  checkIn, setCheckIn,
  checkOut, setCheckOut,
  onPlaceBid
}) {
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [imgIndex, setImgIndex] = useState(0)
  const images = [HOTEL_IMG_1, HOTEL_IMG_2]

  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 0
  const total = nights && bidAmount ? (nights * parseFloat(bidAmount)).toFixed(2) : null

  const handlePlaceBid = () => {
    if (!checkIn || !checkOut) return setError('Please select check-in and check-out dates.')
    if (!bidAmount || parseFloat(bidAmount) <= 0) return setError('Please enter a valid bid amount.')
    if (!agreed) return setError('Please agree to the terms before placing your bid.')
    setError('')
    onPlaceBid()
  }
const [checkInOpen, setCheckInOpen] = useState(false)
const [checkOutOpen, setCheckOutOpen] = useState(false)
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: 'var(--bg)' }}>

      {/* Skull background — exact same as their site */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `url(${SKULL_BG})`,
        backgroundSize: 'contain',
        backgroundRepeat: 'repeat',
        opacity: 0.18
      }} />
      {/* Dark overlay */}
    

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* ── NAVBAR ── */}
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

        {/* ── HERO SECTION — exact same as theirs ── */}
        <div style={{ textAlign: 'center', padding: '48px 24px 32px', position: 'relative' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'white', marginBottom: 12 }}>
            DEATH IS A DEADLINE
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>Students, faculty — name your price.</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>A hotel may let you check in.</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}>Checkout is never guaranteed.</p>
          <p style={{ color: 'var(--muted)', fontStyle: 'italic', marginBottom: 24 }}>— The Grim Keeper</p>
          <button
            onClick={() => document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'transparent',
              border: '1px solid var(--muted)',
              color: 'var(--fg)',
              padding: '10px 28px',
              borderRadius: 999,
              cursor: 'pointer',
              fontSize: '0.9rem',
              display: 'inline-flex', alignItems: 'center', gap: 8
            }}
          >
            ⏳ START BIDDING
          </button>
        </div>

        {/* ── IMAGE CAROUSEL — exact same style ── */}
        <div id="main-content" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 24px', position: 'relative' }}>
          <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', height: 320 }}>
            <img
              src={images[imgIndex]}
              alt="Hotel"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {/* Gradient overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(11,14,17,0.85) 0%, transparent 60%)'
            }} />
            {/* Hotel name overlay on first slide */}
            {imgIndex === 0 && (
              <div style={{ position: 'absolute', bottom: 20, left: 24 }}>
                <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: 4 }}>Student-Only:</p>
                <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'white' }}>PodShare Downtown LA</h2>
              </div>
            )}
            {/* Prev/Next arrows */}
            <button onClick={() => setImgIndex(i => Math.max(0, i - 1))} style={{
              position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%',
              width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
            }}><ChevronLeft size={18} /></button>
            <button onClick={() => setImgIndex(i => Math.min(images.length - 1, i + 1))} style={{
              position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '50%',
              width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
            }}><ChevronRight size={18} /></button>
            {/* Photo count */}
            <div style={{
              position: 'absolute', bottom: 12, right: 12,
              background: 'rgba(0,0,0,0.6)', color: 'white',
              fontSize: '0.8rem', padding: '4px 10px', borderRadius: 999
            }}>8 photos</div>
          </div>
        </div>

        {/* ── MAIN CONTENT GRID — exact same 3-col layout ── */}
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 48px' }}>
         <div style={{
  display: 'grid',
  gridTemplateColumns: '1fr 360px',
  gap: 24,
  alignItems: 'start'
}} className="main-grid">
            {/* ── LEFT: Hotel info + Bid form side by side inside one card ── */}
            <div className="glass-2" style={{ borderRadius: 20, padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                {/* Hotel description — left side of card */}
                <div style={{ flex: 1, minWidth: 200 }}>
                  <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--fg)', marginBottom: 16 }}>
                    Arts District meets Little Tokyo
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                    {[
                      { icon: <Building2 size={16} />, text: 'Hostel' },
                      { icon: <MapPin size={16} />, text: 'Los Angeles, United States' },
                      { icon: <Home size={16} />, text: '100 South Vignes Street' },
                      { icon: <DollarSign size={16} />, text: '60' },
                    ].map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--muted)', fontSize: '0.875rem' }}>
                        <span style={{ color: 'var(--muted)' }}>{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                    This location has 3 breweries within walking distance, as well as the BEST ramen
                    in Little Tokyo and is a short walk to City Hall. The Broad Museum and Disney Hall
                    is also a scooter ride away!
                  </p>
                </div>

                {/* Bid form — right side of card */}
                <div style={{ flex: 1, minWidth: 240 }}>
                  {/* Dates */}
                 {/* Dates */}
{/* Dates */}
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
  {/* Check-in */}
  <div>
    <label style={{ color: 'var(--muted)', fontSize: '0.75rem', display: 'block', marginBottom: 4 }}>
      Check-in
    </label>
    <Popover open={checkInOpen} onOpenChange={setCheckInOpen}>
      <PopoverTrigger asChild>
        <button style={{
          width: '100%', padding: '9px 10px',
          background: 'var(--glass)', border: '1px solid var(--line)',
          borderRadius: 10, color: checkIn ? 'var(--fg)' : 'var(--muted)',
          fontSize: '0.875rem', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 8
        }}>
          <span>{checkIn ? format(new Date(checkIn + 'T00:00:00'), 'MMM d') : 'Check-in'}</span>
          <CalendarIcon size={14} color="var(--muted)" />
        </button>
      </PopoverTrigger>
      <PopoverContent style={{
        background: '#0d1117', border: '1px solid var(--line)',
        borderRadius: 12, padding: 0, width: 'auto'
      }}>
        <Calendar
          mode="single"
          selected={checkIn ? new Date(checkIn + 'T00:00:00') : undefined}
          onSelect={(date) => {
            if (date) {
              const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
              setCheckIn(local.toISOString().split('T')[0])
              setCheckInOpen(false)
            }
          }}
          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
          className="text-white"
        />
      </PopoverContent>
    </Popover>
  </div>

  {/* Check-out */}
  <div>
    <label style={{ color: 'var(--muted)', fontSize: '0.75rem', display: 'block', marginBottom: 4 }}>
      Check-out
    </label>
    <Popover open={checkOutOpen} onOpenChange={setCheckOutOpen}>
      <PopoverTrigger asChild>
        <button style={{
          width: '100%', padding: '9px 10px',
          background: 'var(--glass)', border: '1px solid var(--line)',
          borderRadius: 10, color: checkOut ? 'var(--fg)' : 'var(--muted)',
          fontSize: '0.875rem', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 8
        }}>
          <span>{checkOut ? format(new Date(checkOut + 'T00:00:00'), 'MMM d') : 'Check-out'}</span>
          <CalendarIcon size={14} color="var(--muted)" />
        </button>
      </PopoverTrigger>
      <PopoverContent style={{
        background: '#0d1117', border: '1px solid var(--line)',
        borderRadius: 12, padding: 0, width: 'auto'
      }}>
        <Calendar
          mode="single"
          selected={checkOut ? new Date(checkOut + 'T00:00:00') : undefined}
          onSelect={(date) => {
            if (date) {
              const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
              setCheckOut(local.toISOString().split('T')[0])
              setCheckOutOpen(false)
            }
          }}
          disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))}
          className="text-white"
        />
      </PopoverContent>
    </Popover>
  </div>
</div>
                  {/* Bid amount */}
                  <div style={{ marginBottom: 12 }}>
                    <label style={{ color: 'var(--muted)', fontSize: '0.75rem', display: 'block', marginBottom: 4 }}>
                      Your Bid Per Night
                    </label>
                    <div style={{ position: 'relative' }}>
                      <span style={{
                        position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
                        color: 'var(--muted)'
                      }}>$</span>
                      <input
                        type="number" min="1" placeholder="0"
                        value={bidAmount} onChange={e => setBidAmount(e.target.value)}
                        style={{
                          width: '100%', padding: '10px 10px 10px 24px',
                          background: 'var(--glass)', border: '1px solid var(--line)',
                          borderRadius: 10, color: 'var(--fg)', fontSize: '0.95rem',
                          outline: 'none', colorScheme: 'dark'
                        }}
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  {total && (
                    <div style={{
                      background: 'var(--glass)', border: '1px solid var(--line)',
                      borderRadius: 10, padding: '8px 12px', marginBottom: 12,
                      display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem'
                    }}>
                      <span style={{ color: 'var(--muted)' }}>{nights} night{nights > 1 ? 's' : ''} × ${bidAmount}</span>
                      <span style={{ color: 'var(--fg)', fontWeight: 600 }}>${total}</span>
                    </div>
                  )}


{/* Card Details */}
<div style={{ marginBottom: 12 }}>
  <label style={{ color: 'var(--muted)', fontSize: '0.75rem', display: 'block', marginBottom: 4 }}>
    Card Details
  </label>
  <div style={{
    background: 'var(--glass)', border: '1px solid var(--line)',
    borderRadius: 10, padding: '10px 12px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <CreditCard size={16} color="var(--muted)" />
      <span style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Card number</span>
    </div>
    <span style={{
      fontSize: '0.75rem', fontWeight: 600,
      color: '#4285f4', cursor: 'pointer'
    }}>Autofill link</span>
  </div>
</div>

                  {/* Trust badge — NEW */}
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    background: 'rgba(34,197,94,0.08)',
                    border: '1px solid rgba(34,197,94,0.2)',
                    borderRadius: 10, padding: '8px 12px', marginBottom: 12
                  }}>
                    <Shield size={14} color="var(--success)" />
                    <span style={{ color: 'var(--success)', fontSize: '0.78rem' }}>
                      Your card will only be charged if your bid is accepted
                    </span>
                  </div>

                  {/* Terms checkbox — NEW */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 12 }}>
                    <input
                      type="checkbox" id="terms" checked={agreed}
                      onChange={e => setAgreed(e.target.checked)}
                      style={{ marginTop: 2, accentColor: 'var(--brand)', cursor: 'pointer' }}
                    />
                    <label htmlFor="terms" style={{ color: 'var(--muted)', fontSize: '0.75rem', lineHeight: 1.5, cursor: 'pointer' }}>
                      I agree to the <span style={{ color: 'var(--fg)' }}>Terms of Use</span> and understand
                      my card will be charged immediately if accepted.
                    </label>
                  </div>

                  {/* Error */}
                  {error && (
                    <p style={{ color: 'var(--danger)', fontSize: '0.78rem', marginBottom: 10 }}>{error}</p>
                  )}

                  {/* Place Bid button */}
                  <button className="btn-bid" onClick={handlePlaceBid}
                    style={{ width: '100%', padding: '13px', fontSize: '0.95rem', borderRadius: 12 }}>
                    <CreditCard size={16} />
                    Place Bid
                  </button>

                  <p style={{ color: 'var(--muted)', fontSize: '0.72rem', textAlign: 'center', marginTop: 8 }}>
                    Secure Stripe Checkout. Card is only charged if bid is accepted.
                  </p>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Your Outcomes — exact same as theirs ── */}
           <div className="glass-2" style={{ borderRadius: 20, padding: '1.5rem', height: '100%' }}>
              <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--fg)', textAlign: 'center', marginBottom: 16 }}>
                Your Outcomes
              </h3>

              {/* Accepted */}
              <div className="glass" style={{ borderRadius: 14, padding: '1.2rem', textAlign: 'center', marginBottom: 12 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'var(--success)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px'
                }}>
                  <CheckCircle size={28} color="white" />
                </div>
                <p style={{ fontWeight: 700, color: 'var(--fg)', fontSize: '1rem' }}>Bid Accepted!</p>
                <p style={{ color: 'var(--success)', fontSize: '0.82rem', marginTop: 2 }}>
                  You're <span style={{ textDecoration: 'underline' }}>booked</span> at your price.
                </p>
                <div style={{ borderTop: '1px solid var(--line)', marginTop: 12, paddingTop: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--muted)', fontSize: '0.82rem' }}>
                    <CreditCard size={14} />
                    Card charged now
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.75rem', marginTop: 4 }}>
                    Private rate. Not publicly listed.
                  </p>
                </div>
              </div>

              {/* Too Low */}
              <div className="glass" style={{ borderRadius: 14, padding: '1.2rem', textAlign: 'center' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: 'var(--danger)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 10px'
                }}>
                  <XCircle size={28} color="white" />
                </div>
                <p style={{ fontWeight: 700, color: 'var(--fg)', fontSize: '1rem' }}>Too Low</p>
                <p style={{ color: 'var(--danger)', fontSize: '0.82rem', marginTop: 2 }}>No charge.</p>
                <div style={{ borderTop: '1px solid var(--line)', marginTop: 12, paddingTop: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--warning)', fontSize: '0.82rem' }}>
                    <RefreshCw size={14} />
                    Raise your bid
                  </div>
                  <p style={{ color: 'var(--warning)', fontSize: '0.82rem' }}>or try new dates.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── READY SECTION ── */}
          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--fg)', marginBottom: '2rem' }}>
              Ready? <span style={{ color: 'var(--muted)' }}>→</span> Bid{' '}
              <span style={{ color: 'var(--muted)' }}>→</span> Verify{' '}
              <span style={{ color: 'var(--muted)' }}>→</span> Pack Your Bag
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="cards-grid">
              {[
                { icon: <GraduationCap size={36} color="var(--warning)" />, title: 'Verify', sub: 'Students only.', detail: 'up to 60% off retail', muted: '.edu unlocks hidden rates.' },
                { icon: <DollarSign size={36} color="var(--warning)" />, title: 'Bid', sub: 'Name your price.', detail: 'Private', muted: 'No public discounts.' },
                { icon: <Zap size={36} color="var(--warning)" />, title: 'Win or Walk', sub: 'Accepted → Booked', detail: 'Too low → No charge', muted: '' },
              ].map((item, i) => (
                <div key={i} className="glass-2" style={{
                  borderRadius: 18, padding: '1.5rem', textAlign: 'center',
                  border: '1px solid rgba(245,158,11,0.2)'
                }}>
                  <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'center' }}>{item.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.3rem', color: 'var(--fg)', marginBottom: 4 }}>{item.title}</h3>
                  <p style={{ color: 'var(--success)', fontSize: '0.9rem', marginBottom: 12 }}>{item.sub}</p>
                  <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12 }}>
                    <p style={{ color: 'var(--fg)', fontWeight: 600, marginBottom: 4 }}>{item.detail}</p>
                    {item.muted && <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{item.muted}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .main-grid { grid-template-columns: 1fr !important; }
          .cards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}