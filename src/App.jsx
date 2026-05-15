import { useState } from 'react'
import ListingPage from './screens/ListingPage'
import BidReviewModal from './screens/BidReviewModal'
import CountdownScreen from './screens/CountdownScreen'
import ConfirmedScreen from './screens/ConfirmedScreen'

export default function App() {
  const [screen, setScreen] = useState('listing') 
  const [bidAmount, setBidAmount] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')

  return (
    <div>
      {screen === 'listing' && (
        <ListingPage
          bidAmount={bidAmount}
          setBidAmount={setBidAmount}
          checkIn={checkIn}
          setCheckIn={setCheckIn}
          checkOut={checkOut}
          setCheckOut={setCheckOut}
          onPlaceBid={() => setScreen('review')}
        />
      )}
      {screen === 'review' && (
        <BidReviewModal
          bidAmount={bidAmount}
          checkIn={checkIn}
          checkOut={checkOut}
          onConfirm={() => setScreen('countdown')}
          onCancel={() => setScreen('listing')}
        />
      )}
      {screen === 'countdown' && (
        <CountdownScreen
          bidAmount={bidAmount}
          onComplete={() => setScreen('confirmed')}
          onCancel={() => setScreen('listing')}
        />
      )}
      {screen === 'confirmed' && (
        <ConfirmedScreen
          bidAmount={bidAmount}
          checkIn={checkIn}
          checkOut={checkOut}
          onReset={() => setScreen('listing')}
        />
      )}
    </div>
  )
}