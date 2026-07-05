const bricolage = "'Bricolage Grotesque',sans-serif"

const DESTINATIONS = [
  { name: 'Lisbon', variant: 'light' },
  { name: 'Tokyo', variant: 'dark' },
  { name: 'Marrakesh', variant: 'light' },
  { name: 'Reykjavík', variant: 'orange' },
  { name: 'Oaxaca', variant: 'light' },
  { name: 'Kyoto', variant: 'green' },
  { name: 'Porto', variant: 'light' },
  { name: 'Cartagena', variant: 'light' },
]

const pillStyles = {
  light: { background: '#FFFFFF', border: '1px solid #EEE6D6', color: '#12241E' },
  dark: { background: '#123832', color: '#FBF6EC' },
  orange: { background: '#E8934A', color: '#12241E' },
  green: { background: '#1D5045', color: '#FBF6EC' },
}

function DestinationRow() {
  return (
    <div style={{ display: 'flex', gap: 14, paddingRight: 14 }}>
      {DESTINATIONS.map((d) => (
        <span
          key={d.name}
          style={{
            padding: '13px 26px',
            borderRadius: 100,
            fontFamily: bricolage,
            fontSize: 17,
            fontWeight: 600,
            whiteSpace: 'nowrap',
            ...pillStyles[d.variant],
          }}
        >
          {d.name}
        </span>
      ))}
    </div>
  )
}

const HOW_IT_WORKS = [
  {
    badgeBg: '#123832',
    badgeColor: '#FBF6EC',
    title: 'Tell us your trip',
    text: 'Travellers, route, dates, and budget — six fields, thirty seconds.',
  },
  {
    badgeBg: '#1D5045',
    badgeColor: '#FBF6EC',
    title: 'We scan everything',
    text: 'Weather forecasts, flight fares, and stays — matched against your budget.',
  },
  {
    badgeBg: '#E8934A',
    badgeColor: '#12241E',
    title: 'One curated plan',
    text: 'The best flight, the best stay, and the forecast — no endless tabs.',
  },
]

export default function Landing({ goToSearch }) {
  return (
    <>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(160deg,#0E2C26 0%,#194B41 55%,#2E6E5A 100%)',
          overflow: 'hidden',
          animation: 'fadeUp 0.6s ease',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -100,
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,147,74,0.35), transparent 70%)',
            filter: 'blur(10px)',
            animation: 'floatBlob 10s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -160,
            left: -80,
            width: 480,
            height: 480,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%)',
            filter: 'blur(6px)',
            animation: 'floatBlob 12s ease-in-out infinite reverse',
          }}
        />

        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '36px 56px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: '#E8934A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: bricolage,
                fontWeight: 800,
                color: '#0E2C26',
                fontSize: 18,
              }}
            >
              V
            </div>
            <span
              style={{
                fontFamily: bricolage,
                fontWeight: 700,
                fontSize: 19,
                color: '#FBF6EC',
                letterSpacing: 0.2,
              }}
            >
              Voyara
            </span>
          </div>
          <span style={{ color: 'rgba(251,246,236,0.6)', fontSize: 14, fontWeight: 500 }}>
            Trip planning, simplified
          </span>
        </div>

        {/* Floating decor chips */}
        <div
          style={{
            position: 'absolute',
            left: '6%',
            top: '32%',
            background: 'rgba(251,246,236,0.08)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(251,246,236,0.15)',
            borderRadius: 16,
            padding: '14px 18px',
            animation: 'tiltFloatL 7s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: '#E8B27E',
            }}
          >
            Lisbon
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#F2A15C' }} />
            <span style={{ fontFamily: bricolage, fontSize: 20, fontWeight: 700, color: '#FBF6EC' }}>
              26°
            </span>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: '6%',
            top: '56%',
            background: 'rgba(251,246,236,0.08)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(251,246,236,0.15)',
            borderRadius: 16,
            padding: '14px 18px',
            animation: 'tiltFloatR 8s ease-in-out infinite 0.8s',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: '#E8B27E',
            }}
          >
            JFK → LIS
          </div>
          <div
            style={{
              fontFamily: bricolage,
              fontSize: 20,
              fontWeight: 700,
              color: '#FBF6EC',
              marginTop: 6,
            }}
          >
            $742{' '}
            <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(251,246,236,0.6)' }}>
              nonstop
            </span>
          </div>
        </div>

        <div
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px 24px 100px',
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: '#E8B27E',
              marginBottom: 22,
            }}
          >
            Weather · Flights · Hotels
          </div>
          <h1
            style={{
              fontFamily: bricolage,
              fontSize: 'clamp(40px,6vw,76px)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#FBF6EC',
              margin: 0,
              maxWidth: 900,
              textWrap: 'pretty',
            }}
          >
            Your next trip,
            <br />
            planned in one shot.
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: 1.6,
              color: 'rgba(251,246,236,0.72)',
              maxWidth: 520,
              margin: '26px 0 40px',
              fontWeight: 400,
            }}
          >
            Tell us who's going, where, and when — we'll line up the weather, the flight, and the
            stay.
          </p>
          <button
            className="cta-btn"
            onClick={goToSearch}
            style={{
              background: '#E8934A',
              color: '#12241E',
              border: 'none',
              padding: '18px 34px',
              borderRadius: 100,
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "'Manrope',sans-serif",
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              boxShadow: '0 14px 30px rgba(232,147,74,0.28)',
            }}
          >
            Start planning
            <span style={{ fontSize: 18 }}>→</span>
          </button>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 26,
            left: '50%',
            marginLeft: -11,
            color: 'rgba(251,246,236,0.7)',
            fontSize: 22,
            animation: 'bounceCue 1.8s ease-in-out infinite',
            pointerEvents: 'none',
          }}
        >
          ↓
        </div>
      </div>

      {/* How it works */}
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '110px 32px 30px' }}>
        <div className="rise-in" style={{ textAlign: 'center' }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: '#C97327',
              marginBottom: 14,
            }}
          >
            How it works
          </div>
          <h2
            style={{
              fontFamily: bricolage,
              fontSize: 'clamp(30px,4vw,44px)',
              fontWeight: 700,
              color: '#12241E',
              margin: '0 0 60px',
              textWrap: 'pretty',
            }}
          >
            Three inputs. One perfect trip.
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 22 }}>
          {HOW_IT_WORKS.map((step, i) => (
            <div
              key={step.title}
              className={`rise-in-card${i > 0 ? ` delay-${i}` : ''}`}
              style={{
                background: '#FFFFFF',
                border: '1px solid #EEE6D6',
                borderRadius: 22,
                padding: '34px 30px',
              }}
            >
              <div
                style={{
                  fontFamily: bricolage,
                  fontSize: 15,
                  fontWeight: 800,
                  color: step.badgeColor,
                  background: step.badgeBg,
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                }}
              >
                {i + 1}
              </div>
              <div
                style={{
                  fontFamily: bricolage,
                  fontSize: 20,
                  fontWeight: 700,
                  color: '#12241E',
                  marginBottom: 10,
                }}
              >
                {step.title}
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.65, color: '#6B6156', margin: 0 }}>
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Feature showcase */}
      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '90px 32px 40px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 22,
        }}
      >
        <div className="rise-in" style={{ gridColumn: '1/-1' }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: 'uppercase',
              color: '#C97327',
              marginBottom: 14,
            }}
          >
            What you get
          </div>
          <h2
            style={{
              fontFamily: bricolage,
              fontSize: 'clamp(30px,4vw,44px)',
              fontWeight: 700,
              color: '#12241E',
              margin: '0 0 38px',
              maxWidth: 560,
              textWrap: 'pretty',
            }}
          >
            Everything that decides a good trip, in one view.
          </h2>
        </div>

        <div
          className="fade-scale"
          style={{
            background: 'linear-gradient(160deg,#123832,#1D5045)',
            borderRadius: 22,
            padding: 30,
            color: '#FBF6EC',
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: '#E8B27E',
              marginBottom: 18,
            }}
          >
            Weather
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: '#F2A15C',
                boxShadow: '0 0 0 6px rgba(242,161,92,0.2)',
              }}
            />
            <div style={{ fontFamily: bricolage, fontSize: 32, fontWeight: 700 }}>26°</div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: 'rgba(251,246,236,0.7)', margin: 0 }}>
            Day-by-day forecast for your exact dates, so you pack right.
          </p>
        </div>

        <div
          className="fade-scale delay-1"
          style={{
            background: '#FFFFFF',
            border: '1px solid #EEE6D6',
            borderRadius: 22,
            padding: 30,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: '#C97327',
              marginBottom: 18,
            }}
          >
            Flights
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
            <span style={{ fontFamily: bricolage, fontSize: 19, fontWeight: 700, color: '#12241E' }}>
              08:15
            </span>
            <div style={{ flex: 1, position: 'relative', height: 2, background: '#EEE6D6' }}>
              <div
                style={{
                  position: 'absolute',
                  right: -2,
                  top: -3,
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#E8934A',
                }}
              />
            </div>
            <span style={{ fontFamily: bricolage, fontSize: 19, fontWeight: 700, color: '#12241E' }}>
              14:40
            </span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: '#6B6156', margin: 0 }}>
            The single best fare and routing for your party size and budget.
          </p>
        </div>

        <div
          className="fade-scale delay-2"
          style={{
            background: '#FFFFFF',
            border: '1px solid #EEE6D6',
            borderRadius: 22,
            padding: 30,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: '#C97327',
              marginBottom: 18,
            }}
          >
            Stays
          </div>
          <div
            style={{
              width: '100%',
              height: 56,
              borderRadius: 12,
              background: 'linear-gradient(135deg,#1D5045,#3A7A66)',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(251,246,236,0.55)',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            Hotel photo
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: '#6B6156', margin: 0 }}>
            A hand-picked stay near the center, rated 4.5★ or better.
          </p>
        </div>
      </div>

      {/* Destinations marquee */}
      <div style={{ padding: '50px 0 90px', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: 'max-content',
            gap: 14,
            animation: 'marquee 26s linear infinite',
          }}
        >
          <DestinationRow />
          <DestinationRow />
        </div>
      </div>

      {/* Final CTA */}
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 32px 90px' }}>
        <div
          className="fade-scale-cta"
          style={{
            background: 'linear-gradient(140deg,#0E2C26,#1D5045)',
            borderRadius: 30,
            padding: '80px 40px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -100,
              left: '50%',
              marginLeft: -200,
              width: 400,
              height: 400,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(232,147,74,0.25), transparent 70%)',
              filter: 'blur(12px)',
              animation: 'floatBlob 9s ease-in-out infinite',
            }}
          />
          <h2
            style={{
              position: 'relative',
              fontFamily: bricolage,
              fontSize: 'clamp(30px,4.5vw,52px)',
              fontWeight: 700,
              color: '#FBF6EC',
              margin: '0 0 18px',
              textWrap: 'pretty',
            }}
          >
            Ready when you are.
          </h2>
          <p
            style={{
              position: 'relative',
              fontSize: 16.5,
              color: 'rgba(251,246,236,0.7)',
              margin: '0 0 36px',
            }}
          >
            Six inputs stand between you and your next trip.
          </p>
          <button
            className="cta-btn"
            onClick={goToSearch}
            style={{
              position: 'relative',
              background: '#E8934A',
              color: '#12241E',
              border: 'none',
              padding: '17px 32px',
              borderRadius: 100,
              fontSize: 16,
              fontWeight: 700,
              fontFamily: "'Manrope',sans-serif",
              cursor: 'pointer',
              boxShadow: '0 14px 30px rgba(232,147,74,0.28)',
            }}
          >
            Start planning →
          </button>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '36px 8px 0',
            color: '#9C9184',
            fontSize: 13.5,
          }}
        >
          <span style={{ fontFamily: bricolage, fontWeight: 700, color: '#123832', fontSize: 15 }}>
            Voyara
          </span>
          <span>Weather · Flights · Hotels — one search</span>
        </div>
      </div>
    </>
  )
}
