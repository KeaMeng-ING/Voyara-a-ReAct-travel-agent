import { useState } from 'react'
import Landing from './components/Landing.jsx'
import Search from './components/Search.jsx'
import Loading from './components/Loading.jsx'
import Results from './components/Results.jsx'
import { planTrip } from './agent/agent.js'

export const BUDGET_TIERS = ['$1,000–$2,000', '$2,000–$4,000', '$4,000–$7,000', '$7,000+']

function formatDate(d) {
  if (!d) return null
  const dt = new Date(d + 'T00:00:00')
  if (isNaN(dt)) return null
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [travellers, setTravellers] = useState(2)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [budgetIdx, setBudgetIdx] = useState(1)

  // Populated by the ReAct agent after a search.
  const [plan, setPlan] = useState(null)
  const [events, setEvents] = useState([])

  const goToLanding = () => setScreen('landing')
  const goToSearch = () => setScreen('search')

  const fromDisplay = from.trim() || 'New York'
  const toDisplay = to.trim() || 'Lisbon'
  const travellersDisplay = travellers === 1 ? '1 traveller' : `${travellers} travellers`

  const fromD = formatDate(fromDate)
  const toD = formatDate(toDate)
  const dateRangeDisplay = fromD && toD ? `${fromD} – ${toD}` : 'Jul 18 – Jul 25'

  let nights = 7
  if (fromDate && toDate) {
    const diff = (new Date(toDate) - new Date(fromDate)) / 86400000
    if (diff > 0) nights = Math.round(diff)
  }

  const submitSearch = async () => {
    setEvents([])
    setPlan(null)
    setScreen('loading')

    const trip = {
      from: fromDisplay,
      to: toDisplay,
      travellers,
      budgetIdx,
    }

    const result = await planTrip(trip, (event) => {
      setEvents((prev) => [...prev, event])
    })

    setPlan(result)
    setScreen('results')
  }

  // Card data comes from the agent's tool results.
  const weather = plan?.weather ?? null
  const flight = plan?.flight ?? null
  const hotel = plan?.hotel ?? null

  const flightPricePerPerson = flight?.pricePerPerson ?? 0
  const hotelPricePerNight = hotel?.pricePerNight ?? 0
  const estTotal =
    '$' + (flightPricePerPerson * travellers + hotelPricePerNight * nights).toLocaleString('en-US')

  const budgetLabel = BUDGET_TIERS[budgetIdx].split('–')[0].trim()

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        background: '#FBF6EC',
        fontFamily: "'Manrope',sans-serif",
        color: '#1B2E27',
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {screen === 'landing' && <Landing goToSearch={goToSearch} />}
      {screen === 'search' && (
        <Search
          goToLanding={goToLanding}
          travellers={travellers}
          incTravellers={() => setTravellers((t) => Math.min(12, t + 1))}
          decTravellers={() => setTravellers((t) => Math.max(1, t - 1))}
          from={from}
          onFromChange={(e) => setFrom(e.target.value)}
          to={to}
          onToChange={(e) => setTo(e.target.value)}
          fromDate={fromDate}
          onFromDateChange={(e) => setFromDate(e.target.value)}
          toDate={toDate}
          onToDateChange={(e) => setToDate(e.target.value)}
          budgetIdx={budgetIdx}
          selectBudget={setBudgetIdx}
          submitSearch={submitSearch}
        />
      )}
      {screen === 'loading' && <Loading toDisplay={toDisplay} events={events} />}
      {screen === 'results' && (
        <Results
          goToLanding={goToLanding}
          goToSearch={goToSearch}
          fromDisplay={fromDisplay}
          toDisplay={toDisplay}
          dateRangeDisplay={dateRangeDisplay}
          travellersDisplay={travellersDisplay}
          budgetLabel={budgetLabel}
          estTotal={estTotal}
          summary={plan?.summary}
          weather={weather}
          flight={flight}
          hotel={hotel}
          showMap
        />
      )}
    </div>
  )
}
