// Travel tools for the ReAct agent.
//
// Mirrors the pattern in the `reAct` sample (tools.js): each tool is an async
// function that returns a JSON string, and the `tools` array declares them to
// Gemini for native function calling.
//
// - getWeatherForecast uses live data from Open-Meteo (free, no API key).
// - searchFlights / searchHotels derive realistic figures from the real
//   geocoded coordinates (great-circle distance) and the chosen budget tier.

const WARM = '#F2A15C'
const COOL = '#9BB8AE'

// --- shared helpers -------------------------------------------------------

// Look up coordinates for a place name via Open-Meteo's geocoding API.
async function geocode(place) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    place,
  )}&count=1&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Geocoding failed (${res.status}) for "${place}"`)
  const data = await res.json()
  const hit = data.results?.[0]
  if (!hit) throw new Error(`Couldn't find a place called "${place}"`)
  return {
    name: hit.name,
    country: hit.country,
    latitude: hit.latitude,
    longitude: hit.longitude,
  }
}

// WMO weather code -> short human-readable condition.
function describeWeatherCode(code) {
  if (code === 0) return 'Clear sky'
  if (code <= 2) return 'Partly sunny'
  if (code === 3) return 'Cloudy'
  if (code <= 48) return 'Foggy'
  if (code <= 57) return 'Drizzle'
  if (code <= 67) return 'Rainy'
  if (code <= 77) return 'Snowy'
  if (code <= 82) return 'Rain showers'
  if (code <= 86) return 'Snow showers'
  return 'Thunderstorm'
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function weekdayLabel(isoDate) {
  const d = new Date(isoDate + 'T00:00:00')
  return isNaN(d) ? isoDate : WEEKDAYS[d.getDay()]
}

// Deterministic small integer from a string (so repeat searches are stable).
function hashString(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

// Great-circle distance in km between two lat/lon points.
function haversineKm(a, b) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const R = 6371
  const dLat = toRad(b.latitude - a.latitude)
  const dLon = toRad(b.longitude - a.longitude)
  const lat1 = toRad(a.latitude)
  const lat2 = toRad(b.latitude)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function threeLetterCode(name) {
  return name.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'XXX'
}

function addMinutes(hhmm, minutes) {
  const [h, m] = hhmm.split(':').map(Number)
  const total = (h * 60 + m + minutes) % 1440
  const nh = String(Math.floor(total / 60)).padStart(2, '0')
  const nm = String(total % 60).padStart(2, '0')
  return `${nh}:${nm}`
}

// --- tools ----------------------------------------------------------------

export async function getWeatherForecast({ destination }) {
  try {
    const place = await geocode(destination)
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}` +
      `&longitude=${place.longitude}` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
      `&forecast_days=4&timezone=auto`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Weather lookup failed (${res.status})`)
    const data = await res.json()
    const daily = data.daily
    if (!daily?.time?.length) throw new Error('No forecast data returned')

    const forecast = daily.time.map((date, i) => {
      const high = Math.round(daily.temperature_2m_max[i])
      return {
        label: weekdayLabel(date),
        temp: high,
        color: high >= 24 ? WARM : COOL,
      }
    })

    return JSON.stringify({
      location: `${place.name}, ${place.country}`,
      high: Math.round(daily.temperature_2m_max[0]),
      low: Math.round(daily.temperature_2m_min[0]),
      condition: describeWeatherCode(daily.weather_code[0]),
      forecast,
    })
  } catch (err) {
    return JSON.stringify({ error: err.message ?? 'Weather lookup failed' })
  }
}

const AIRLINES = ['Aurora Air', 'Meridian', 'Northwind', 'Vela Airways', 'Cirrus Jet', 'Solstice Air']

export async function searchFlights({ origin, destination, travellers = 1 }) {
  try {
    const [from, to] = await Promise.all([geocode(origin), geocode(destination)])
    const distanceKm = haversineKm(from, to)

    // ~800 km/h cruise + ~45 min for taxi/climb/descent.
    const totalMinutes = Math.max(60, Math.round((distanceKm / 800) * 60) + 45)
    const stops = distanceKm > 6000 ? '1 stop' : 'Nonstop'
    const departTime = '08:15'
    const arriveTime = addMinutes(departTime, totalMinutes)
    const duration = `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`

    // Base fare scaled by distance, nudged deterministically per route.
    const seed = hashString(`${from.name}->${to.name}`)
    const pricePerPerson = Math.round(
      (95 + distanceKm * 0.11 + (seed % 60)) / 1,
    )
    const airline = AIRLINES[seed % AIRLINES.length]

    return JSON.stringify({
      airline: `${airline} · ${stops}`,
      stops,
      departTime,
      arriveTime,
      duration,
      fromCode: threeLetterCode(from.name),
      toCode: threeLetterCode(to.name),
      distanceKm: Math.round(distanceKm),
      pricePerPerson,
      travellers,
      price: `$${pricePerPerson.toLocaleString('en-US')}`,
    })
  } catch (err) {
    return JSON.stringify({ error: err.message ?? 'Flight search failed' })
  }
}

const HOTEL_NAMES = [
  'The Harbor House',
  'Casa Verde',
  'The Lantern Hotel',
  'Marlowe & Fig',
  'Riverside Rooms',
  'The Old Quarter Inn',
]
const HOTEL_AREAS = [
  'Old Town · 5 min to center',
  'Waterfront · harbour views',
  'Arts District · walkable',
  'City Center · steps from transit',
]

// Budget tier -> nightly rate band. Index matches App's BUDGET_TIERS order.
const NIGHTLY_BY_TIER = [95, 165, 260, 420]

export async function searchHotels({ destination, budgetTier = 1 }) {
  try {
    const place = await geocode(destination)
    const seed = hashString(place.name)
    const tier = Math.min(NIGHTLY_BY_TIER.length - 1, Math.max(0, Number(budgetTier) || 0))
    const base = NIGHTLY_BY_TIER[tier]
    const pricePerNight = base + (seed % 40)
    const rating = (4.2 + (seed % 8) / 10).toFixed(1)

    return JSON.stringify({
      name: HOTEL_NAMES[seed % HOTEL_NAMES.length],
      rating,
      area: HOTEL_AREAS[seed % HOTEL_AREAS.length],
      pricePerNight,
      price: `$${pricePerNight.toLocaleString('en-US')}`,
    })
  } catch (err) {
    return JSON.stringify({ error: err.message ?? 'Hotel search failed' })
  }
}

// Gemini native function-calling declarations.
export const tools = [
  {
    functionDeclarations: [
      {
        name: 'getWeatherForecast',
        description:
          'Get the live 4-day weather forecast for a destination city (real data from Open-Meteo).',
        parameters: {
          type: 'object',
          properties: {
            destination: {
              type: 'string',
              description: 'The destination city, e.g. "Lisbon" or "Tokyo, Japan".',
            },
          },
          required: ['destination'],
        },
      },
      {
        name: 'searchFlights',
        description:
          'Search for a round-trip flight between two cities. Returns airline, times, duration and price per person.',
        parameters: {
          type: 'object',
          properties: {
            origin: { type: 'string', description: 'Departure city, e.g. "New York".' },
            destination: { type: 'string', description: 'Arrival city, e.g. "Lisbon".' },
            travellers: {
              type: 'number',
              description: 'Number of travellers on the trip.',
            },
          },
          required: ['origin', 'destination'],
        },
      },
      {
        name: 'searchHotels',
        description:
          'Find a hotel in the destination city that fits the traveller\'s budget tier. Returns name, rating, area and nightly price.',
        parameters: {
          type: 'object',
          properties: {
            destination: { type: 'string', description: 'Destination city, e.g. "Lisbon".' },
            budgetTier: {
              type: 'number',
              description:
                'Budget tier index: 0 = economy, 1 = moderate, 2 = premium, 3 = luxury.',
            },
          },
          required: ['destination'],
        },
      },
    ],
  },
]
