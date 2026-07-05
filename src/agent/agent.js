import { GoogleGenAI } from "@google/genai";
import {
  getWeatherForecast,
  searchFlights,
  searchHotels,
  tools,
} from "./tools.js";

// Vite exposes VITE_-prefixed vars on import.meta.env in the browser.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

export const ai = new GoogleGenAI({ apiKey });

const availableFunctions = {
  getWeatherForecast,
  searchFlights,
  searchHotels,
};

const SYSTEM_INSTRUCTION = `You are Voyara, a helpful AI travel-planning agent.
Given a trip request, gather real information using the tools available to you:
call getWeatherForecast for the destination, searchFlights for the route, and
searchHotels for the stay. Always use the tools rather than guessing.
Once you have all three, reply with a short, friendly 2-3 sentence summary of the
trip that references the real weather, flight, and hotel you found. Do not output
JSON — just the natural-language summary.`;

function parseToolResult(raw) {
  try {
    const parsed = JSON.parse(raw);
    return parsed?.error ? null : parsed;
  } catch {
    return null;
  }
}

// Runs the ReAct loop for a trip and returns { summary, weather, flight, hotel }.
// `trip` carries the structured search inputs; `onEvent` streams progress for the UI.
export async function planTrip(trip, onEvent = () => {}) {
  const { from, to, travellers, budgetIdx } = trip;

  const query =
    `Plan a trip for ${travellers} traveller${travellers === 1 ? "" : "s"} ` +
    `from ${from} to ${to}. Budget tier index is ${budgetIdx} ` +
    `(0=economy, 1=moderate, 2=premium, 3=luxury). ` +
    `Find the weather, a flight, and a hotel, then summarise the trip.`;

  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingBudget: 0 },
      tools,
    },
  });

  // Latest structured result captured per tool, used to build the trip cards.
  const captured = { weather: null, flight: null, hotel: null };
  const captureMap = {
    getWeatherForecast: "weather",
    searchFlights: "flight",
    searchHotels: "hotel",
  };

  const MAX_ITERATIONS = 6;
  let summary = "";
  let response;

  try {
    response = await chat.sendMessage({ message: query });
  } catch (err) {
    const message = `Sorry, I couldn't reach the model: ${err.message ?? err}`;
    onEvent({ type: "error", message });
    return { summary: message, ...(await fallbacks(trip, captured, onEvent)) };
  }

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const functionCalls = response.functionCalls ?? [];

    // No function calls -> the model produced its final text answer.
    if (functionCalls.length === 0) {
      summary = response.text ?? "";
      onEvent({ type: "answer", message: summary });
      break;
    }

    const functionResponseParts = [];
    for (const functionCall of functionCalls) {
      onEvent({
        type: "tool-call",
        name: functionCall.name,
        args: functionCall.args,
      });

      const fn = availableFunctions[functionCall.name];
      let result;
      if (!fn) {
        result = JSON.stringify({
          error: `Unknown tool: ${functionCall.name}`,
        });
      } else {
        try {
          result = await fn(functionCall.args ?? {});
        } catch (err) {
          result = JSON.stringify({ error: err.message ?? String(err) });
        }
      }

      const key = captureMap[functionCall.name];
      if (key) {
        const parsed = parseToolResult(result);
        if (parsed) captured[key] = parsed;
      }

      onEvent({ type: "tool-result", name: functionCall.name, result });

      functionResponseParts.push({
        functionResponse: {
          name: functionCall.name,
          id: functionCall.id,
          response: { result },
        },
      });
    }

    try {
      response = await chat.sendMessage({ message: functionResponseParts });
    } catch (err) {
      const message = `Sorry, I couldn't reach the model: ${err.message ?? err}`;
      onEvent({ type: "error", message });
      break;
    }
  }

  // Ensure every card has data even if the model skipped a tool.
  const filled = await fallbacks(trip, captured, onEvent);
  return { summary, ...filled };
}

// Directly call any tool the model didn't, so the results screen is complete.
async function fallbacks(trip, captured, onEvent) {
  const { from, to, travellers, budgetIdx } = trip;

  if (!captured.weather) {
    onEvent({
      type: "tool-call",
      name: "getWeatherForecast",
      args: { destination: to },
    });
    captured.weather = parseToolResult(
      await getWeatherForecast({ destination: to }),
    );
  }
  if (!captured.flight) {
    onEvent({
      type: "tool-call",
      name: "searchFlights",
      args: { origin: from, destination: to, travellers },
    });
    captured.flight = parseToolResult(
      await searchFlights({ origin: from, destination: to, travellers }),
    );
  }
  if (!captured.hotel) {
    onEvent({
      type: "tool-call",
      name: "searchHotels",
      args: { destination: to, budgetTier: budgetIdx },
    });
    captured.hotel = parseToolResult(
      await searchHotels({ destination: to, budgetTier: budgetIdx }),
    );
  }

  return {
    weather: captured.weather,
    flight: captured.flight,
    hotel: captured.hotel,
  };
}
