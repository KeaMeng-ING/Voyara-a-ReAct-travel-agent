# Voyara — a ReAct travel agent

A travel-planning web app (React + Vite) powered by a **ReAct-style (Reason +
Act) agent** built on the Google Gemini API with native function calling. When
you search for a trip, a Gemini agent reasons about the request and calls local
tools to gather **real** weather, flight, and hotel information before writing a
short summary and populating the results screen.

Modeled on the minimal [`reAct`](../reAct) sample (Gemini chat loop +
`tools.js`), extended with travel-specific tools and a React UI.

## How the agent works

`src/agent/agent.js` starts a Gemini chat session with the tool declarations
from `src/agent/tools.js` attached, then runs the ReAct loop:

1. Sends the trip request to the model.
2. If the response includes function calls, runs the matching tools and sends
   their results back as function responses.
3. Repeats until the model returns a final text summary (or the iteration limit
   is reached).

Progress (tool calls, tool results, the final answer, errors) is streamed
through an `onEvent` callback. The **Loading** screen renders these live as the
agent works; the **Results** screen shows the agent's summary plus cards built
from the tool results. If the model skips a tool, the agent calls it directly as
a fallback so the results screen is always complete.

## Tools

- `getWeatherForecast({ destination })` — live 4-day forecast from
  [Open-Meteo](https://open-meteo.com) (geocoding + forecast, no API key).
- `searchFlights({ origin, destination, travellers })` — airline, times,
  duration and per-person price derived from the real great-circle distance
  between the two geocoded cities.
- `searchHotels({ destination, budgetTier })` — a hotel matching the chosen
  budget tier, with nightly rate and rating.

## Screens

- **Landing** — hero, "How it works", feature showcase, destinations marquee, CTA.
- **Search** — traveller count, from/to, dates, and budget tier.
- **Loading** — animated spinner with a **live log of the agent's ReAct steps**.
- **Results** — the agent's trip summary plus Weather, Flight, and Hotel cards
  and a route map preview.

## Setup

```sh
npm install
```

Create a `.env` in the project root with your Gemini API key:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

## Usage

```sh
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
```

## Structure

```
src/
  App.jsx                 # screen state; runs the agent on search
  index.css               # keyframes, hover/focus states, animations
  agent/
    agent.js              # Gemini ReAct loop (adapted from reAct/index.js)
    tools.js              # weather / flight / hotel tools + Gemini declarations
  components/
    Landing.jsx
    Search.jsx
    Loading.jsx           # live ReAct step log
    Results.jsx           # agent summary + result cards
```
