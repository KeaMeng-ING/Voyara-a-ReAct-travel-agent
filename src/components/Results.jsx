const bricolage = "'Bricolage Grotesque',sans-serif"

const cardStyle = {
  background: '#FFFFFF',
  borderRadius: 22,
  padding: 28,
  border: '1px solid #EEE6D6',
}

const eyebrowStyle = {
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: 1.5,
  textTransform: 'uppercase',
  color: '#C97327',
}

// Fallbacks so a failed tool call never crashes the results cards.
const EMPTY_WEATHER = { high: '—', low: '—', condition: 'Unavailable', forecast: [] }
const EMPTY_FLIGHT = {
  airline: 'No flight found',
  stops: '—',
  departTime: '—',
  arriveTime: '—',
  duration: '—',
  fromCode: '—',
  toCode: '—',
  price: '—',
}
const EMPTY_HOTEL = { name: 'No hotel found', rating: '—', area: '', price: '—' }

export default function Results({
  goToLanding,
  goToSearch,
  fromDisplay,
  toDisplay,
  dateRangeDisplay,
  travellersDisplay,
  budgetLabel,
  estTotal,
  summary,
  weather,
  flight,
  hotel,
  showMap,
}) {
  weather = weather ?? EMPTY_WEATHER
  flight = flight ?? EMPTY_FLIGHT
  hotel = hotel ?? EMPTY_HOTEL
  return (
    <div style={{ minHeight: '100vh', padding: '0 0 80px', animation: 'fadeUp 0.5s ease' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '32px 56px 0',
        }}
      >
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
          onClick={goToLanding}
        >
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              background: '#123832',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: bricolage,
              fontWeight: 800,
              color: '#FBF6EC',
              fontSize: 15,
            }}
          >
            V
          </div>
          <span style={{ fontFamily: bricolage, fontWeight: 700, fontSize: 17, color: '#123832' }}>
            Voyara
          </span>
        </div>
        <button
          className="new-search-btn"
          onClick={goToSearch}
          style={{
            background: '#FFFFFF',
            border: '1px solid #E4DCC9',
            color: '#12241E',
            padding: '11px 20px',
            borderRadius: 100,
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: "'Manrope',sans-serif",
          }}
        >
          ← New search
        </button>
      </div>

      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 32px 0' }}>
        {/* Trip summary */}
        <div
          style={{
            background: 'linear-gradient(120deg,#123832,#1D5045)',
            borderRadius: 26,
            padding: '34px 38px',
            color: '#FBF6EC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
                color: '#E8B27E',
                marginBottom: 10,
              }}
            >
              Trip summary
            </div>
            <div
              style={{
                fontFamily: bricolage,
                fontSize: 32,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                flexWrap: 'wrap',
              }}
            >
              <span>{fromDisplay}</span>
              <span style={{ color: '#E8934A' }}>→</span>
              <span>{toDisplay}</span>
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 14.5,
                color: 'rgba(251,246,236,0.75)',
                display: 'flex',
                gap: 20,
                flexWrap: 'wrap',
              }}
            >
              <span>{dateRangeDisplay}</span>
              <span>·</span>
              <span>{travellersDisplay}</span>
              <span>·</span>
              <span>{budgetLabel} budget</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: 12,
                color: 'rgba(251,246,236,0.6)',
                textTransform: 'uppercase',
                letterSpacing: 1.5,
                fontWeight: 700,
              }}
            >
              Est. total
            </div>
            <div style={{ fontFamily: bricolage, fontSize: 34, fontWeight: 700, color: '#F2A15C' }}>
              {estTotal}
            </div>
          </div>
        </div>

        {/* AI summary from the ReAct agent */}
        {summary && (
          <div
            style={{
              marginTop: 22,
              background: '#FFFFFF',
              borderRadius: 22,
              border: '1px solid #EEE6D6',
              padding: '24px 28px',
              display: 'flex',
              gap: 16,
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 34,
                height: 34,
                borderRadius: 10,
                background: '#123832',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 17,
              }}
            >
              ✨
            </div>
            <div>
              <div style={{ ...eyebrowStyle, marginBottom: 6 }}>Voyara's take</div>
              <div style={{ fontSize: 15, lineHeight: 1.55, color: '#3A342B' }}>{summary}</div>
            </div>
          </div>
        )}

        {/* Cards row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.15fr 1.15fr',
            gap: 22,
            marginTop: 24,
          }}
        >
          {/* Weather */}
          <div style={cardStyle}>
            <div style={{ ...eyebrowStyle, marginBottom: 16 }}>Weather</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  position: 'relative',
                  width: 46,
                  height: 46,
                  borderRadius: '50%',
                  background: '#F2A15C',
                  boxShadow: '0 0 0 6px rgba(242,161,92,0.18)',
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: bricolage,
                    fontSize: 34,
                    fontWeight: 700,
                    color: '#12241E',
                    lineHeight: 1,
                  }}
                >
                  {weather.high}°
                </div>
                <div style={{ fontSize: 13.5, color: '#6B6156', marginTop: 4 }}>
                  {weather.condition} · low {weather.low}°
                </div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 22,
                paddingTop: 18,
                borderTop: '1px solid #EEE6D6',
              }}
            >
              {weather.forecast.map((day) => (
                <div key={day.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#6B6156', marginBottom: 8 }}>
                    {day.label}
                  </div>
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: day.color,
                      margin: '0 auto 8px',
                    }}
                  />
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#12241E' }}>{day.temp}°</div>
                </div>
              ))}
            </div>
          </div>

          {/* Flight */}
          <div style={cardStyle}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}
            >
              <div style={eyebrowStyle}>Flight</div>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 700,
                  color: '#1D5045',
                  background: '#E7F1EC',
                  padding: '5px 10px',
                  borderRadius: 100,
                }}
              >
                {flight.stops}
              </div>
            </div>
            <div
              style={{
                fontFamily: bricolage,
                fontSize: 19,
                fontWeight: 700,
                color: '#12241E',
                marginBottom: 16,
              }}
            >
              {flight.airline}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#12241E' }}>
                  {flight.departTime}
                </div>
                <div style={{ fontSize: 12, color: '#6B6156', marginTop: 2 }}>{flight.fromCode}</div>
              </div>
              <div style={{ flex: 1, position: 'relative', height: 2, background: '#EEE6D6' }}>
                <div
                  style={{
                    position: 'absolute',
                    right: -2,
                    top: -4,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#E8934A',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: -18,
                    width: '100%',
                    textAlign: 'center',
                    fontSize: 11,
                    color: '#9C9184',
                  }}
                >
                  {flight.duration}
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#12241E' }}>
                  {flight.arriveTime}
                </div>
                <div style={{ fontSize: 12, color: '#6B6156', marginTop: 2 }}>{flight.toCode}</div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 22,
                paddingTop: 18,
                borderTop: '1px solid #EEE6D6',
              }}
            >
              <span style={{ fontSize: 13, color: '#6B6156' }}>Round trip · per person</span>
              <span style={{ fontFamily: bricolage, fontSize: 22, fontWeight: 700, color: '#12241E' }}>
                {flight.price}
              </span>
            </div>
          </div>

          {/* Hotel */}
          <div style={cardStyle}>
            <div style={{ ...eyebrowStyle, marginBottom: 16 }}>Hotel</div>
            <div
              style={{
                width: '100%',
                height: 84,
                borderRadius: 14,
                background: 'linear-gradient(135deg,#1D5045,#3A7A66)',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'rgba(251,246,236,0.55)',
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              Hotel photo
            </div>
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
            >
              <div style={{ fontFamily: bricolage, fontSize: 18, fontWeight: 700, color: '#12241E' }}>
                {hotel.name}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#C97327' }}>★ {hotel.rating}</div>
            </div>
            <div style={{ fontSize: 13, color: '#6B6156', marginTop: 4 }}>{hotel.area}</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 20,
                paddingTop: 18,
                borderTop: '1px solid #EEE6D6',
              }}
            >
              <span style={{ fontSize: 13, color: '#6B6156' }}>Per night</span>
              <span style={{ fontFamily: bricolage, fontSize: 22, fontWeight: 700, color: '#12241E' }}>
                {hotel.price}
              </span>
            </div>
          </div>
        </div>

        {/* Map preview */}
        {showMap && (
          <div
            style={{
              marginTop: 22,
              background: '#FFFFFF',
              borderRadius: 22,
              border: '1px solid #EEE6D6',
              padding: 28,
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ ...eyebrowStyle, marginBottom: 10 }}>Route</div>
              <div
                style={{
                  fontFamily: bricolage,
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#12241E',
                  marginBottom: 6,
                }}
              >
                {fromDisplay} to {toDisplay}
              </div>
              <div style={{ fontSize: 13.5, color: '#6B6156' }}>
                Map preview — connect a live map provider to render this route.
              </div>
            </div>
            <div
              style={{
                flex: 1.4,
                minWidth: 320,
                height: 150,
                borderRadius: 16,
                background: '#FBF6EC',
                border: '1px solid #EEE6D6',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 320 150"
                preserveAspectRatio="none"
                style={{ position: 'absolute', inset: 0 }}
              >
                <path
                  d="M 30 110 Q 140 20 290 45"
                  fill="none"
                  stroke="#E8934A"
                  strokeWidth="2"
                  strokeDasharray="6 7"
                />
              </svg>
              <div
                style={{
                  position: 'absolute',
                  left: 22,
                  bottom: 26,
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#123832',
                  boxShadow: '0 0 0 4px rgba(18,56,50,0.15)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 24,
                  top: 34,
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: '#E8934A',
                  boxShadow: '0 0 0 4px rgba(232,147,74,0.2)',
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
