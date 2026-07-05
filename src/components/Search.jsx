import { BUDGET_TIERS } from '../App.jsx'

const bricolage = "'Bricolage Grotesque',sans-serif"

const labelStyle = {
  display: 'block',
  fontSize: 12.5,
  fontWeight: 700,
  color: '#6B6156',
  textTransform: 'uppercase',
  letterSpacing: 0.8,
  marginBottom: 8,
}

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: 14,
  border: '1px solid #EEE6D6',
  background: '#FBF6EC',
  fontSize: 15,
  fontFamily: "'Manrope',sans-serif",
  color: '#12241E',
  outline: 'none',
}

export default function Search({
  goToLanding,
  travellers,
  incTravellers,
  decTravellers,
  from,
  onFromChange,
  to,
  onToChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  budgetIdx,
  selectBudget,
  submitSearch,
}) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        animation: 'fadeUp 0.5s ease',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '32px 56px',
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
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px 24px 60px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 680,
            background: '#FFFFFF',
            borderRadius: 28,
            padding: '44px 44px 38px',
            boxShadow: '0 30px 60px -20px rgba(18,56,50,0.18)',
            border: '1px solid #EEE6D6',
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#C97327',
              marginBottom: 10,
            }}
          >
            Plan your trip
          </div>
          <h2
            style={{
              fontFamily: bricolage,
              fontSize: 30,
              fontWeight: 700,
              margin: '0 0 30px',
              color: '#12241E',
            }}
          >
            Where to, and with whom?
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px 20px' }}>
            <div style={{ gridColumn: '1/-1' }}>
              <label style={labelStyle}>Number of travellers</label>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  background: '#FBF6EC',
                  border: '1px solid #EEE6D6',
                  borderRadius: 14,
                  padding: '10px 16px',
                  width: 'fit-content',
                }}
              >
                <button
                  onClick={decTravellers}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    border: 'none',
                    background: '#FFFFFF',
                    color: '#123832',
                    fontSize: 18,
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                  }}
                >
                  −
                </button>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    minWidth: 20,
                    textAlign: 'center',
                    fontFamily: bricolage,
                  }}
                >
                  {travellers}
                </span>
                <button
                  onClick={incTravellers}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    border: 'none',
                    background: '#123832',
                    color: '#FBF6EC',
                    fontSize: 18,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label style={labelStyle}>Flying from</label>
              <input
                className="text-input"
                value={from}
                onChange={onFromChange}
                placeholder="e.g. New York (JFK)"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Flying to</label>
              <input
                className="text-input"
                value={to}
                onChange={onToChange}
                placeholder="e.g. Lisbon (LIS)"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Depart date</label>
              <input
                className="text-input"
                type="date"
                value={fromDate}
                onChange={onFromDateChange}
                style={{ ...inputStyle, padding: '13px 16px' }}
              />
            </div>
            <div>
              <label style={labelStyle}>Return date</label>
              <input
                className="text-input"
                type="date"
                value={toDate}
                onChange={onToDateChange}
                style={{ ...inputStyle, padding: '13px 16px' }}
              />
            </div>

            <div style={{ gridColumn: '1/-1' }}>
              <label style={labelStyle}>Budget</label>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {BUDGET_TIERS.map((label, i) => {
                  const selected = i === budgetIdx
                  return (
                    <button
                      key={label}
                      onClick={() => selectBudget(i)}
                      style={{
                        padding: '11px 18px',
                        borderRadius: 100,
                        border: `1px solid ${selected ? '#123832' : '#EEE6D6'}`,
                        background: selected ? '#123832' : '#FBF6EC',
                        color: selected ? '#FBF6EC' : '#12241E',
                        fontSize: 13.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: "'Manrope',sans-serif",
                      }}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <button
            className="submit-btn"
            onClick={submitSearch}
            style={{
              marginTop: 32,
              width: '100%',
              background: '#123832',
              color: '#FBF6EC',
              border: 'none',
              padding: 17,
              borderRadius: 14,
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "'Manrope',sans-serif",
              cursor: 'pointer',
            }}
          >
            Find my trip
          </button>
        </div>
      </div>
    </div>
  )
}
