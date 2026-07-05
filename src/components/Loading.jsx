const bricolage = "'Bricolage Grotesque',sans-serif"

const TOOL_LABELS = {
  getWeatherForecast: 'Checking the weather',
  searchFlights: 'Searching flights',
  searchHotels: 'Finding a hotel',
}

// Turn a raw ReAct event into a short, friendly line for the log.
function describeEvent(event) {
  if (event.type === 'tool-call') {
    return { text: TOOL_LABELS[event.name] ?? `Calling ${event.name}`, done: false }
  }
  if (event.type === 'tool-result') {
    let detail = ''
    try {
      const r = JSON.parse(event.result)
      if (r.error) detail = ` — ${r.error}`
      else if (event.name === 'getWeatherForecast') detail = ` — ${r.high}° ${r.condition}`
      else if (event.name === 'searchFlights') detail = ` — ${r.airline} ${r.price}`
      else if (event.name === 'searchHotels') detail = ` — ${r.name} ${r.price}/night`
    } catch {
      /* ignore */
    }
    return { text: `${TOOL_LABELS[event.name] ?? event.name}${detail}`, done: true }
  }
  if (event.type === 'answer') return { text: 'Writing your trip summary', done: true }
  if (event.type === 'error') return { text: event.message, done: true, error: true }
  return null
}

export default function Loading({ toDisplay, events = [] }) {
  // Keep only the meaningful, resolved steps (skip the initial tool-call lines,
  // which get superseded by their tool-result once they land).
  const steps = events
    .map(describeEvent)
    .filter(Boolean)
    .filter((s, i, arr) => s.done || i === arr.length - 1)

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0E2C26',
        animation: 'fadeUp 0.4s ease',
        padding: '0 24px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 96,
          height: 96,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '2px solid rgba(232,147,74,0.5)',
            animation: 'pulseRing 1.8s ease-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            border: '2px solid rgba(232,147,74,0.5)',
            animation: 'pulseRing 1.8s ease-out infinite 0.6s',
          }}
        />
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            border: '3px solid rgba(251,246,236,0.15)',
            borderTopColor: '#E8934A',
            animation: 'spin 0.9s linear infinite',
          }}
        />
      </div>
      <div
        style={{
          marginTop: 34,
          fontFamily: bricolage,
          fontSize: 22,
          fontWeight: 700,
          color: '#FBF6EC',
        }}
      >
        Lining up your trip to {toDisplay}
      </div>
      <div style={{ marginTop: 10, fontSize: 14.5, color: 'rgba(251,246,236,0.55)' }}>
        The agent is checking weather, flights, and hotels…
      </div>

      {steps.length > 0 && (
        <div
          style={{
            marginTop: 28,
            width: '100%',
            maxWidth: 380,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {steps.map((s, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 13.5,
                color: s.error ? '#F2A15C' : 'rgba(251,246,236,0.8)',
                background: 'rgba(251,246,236,0.06)',
                border: '1px solid rgba(251,246,236,0.08)',
                borderRadius: 10,
                padding: '9px 13px',
                animation: 'fadeUp 0.3s ease',
              }}
            >
              <span style={{ color: s.done ? '#7FD1A8' : '#E8934A', fontWeight: 700 }}>
                {s.done ? '✓' : '…'}
              </span>
              {s.text}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
