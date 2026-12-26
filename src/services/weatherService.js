const BASE_URL = "https://api.open-meteo.com/v1/forecast";
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 50;

const weatherCache = new Map();

const getCachedWeather = (key) => {
  const entry = weatherCache.get(key);
  if (!entry) {
    return null;
  }

  if (Date.now() > entry.expiresAt) {
    weatherCache.delete(key);
    return null;
  }

  return entry.value;
};

const setCachedWeather = (key, value) => {
  if (weatherCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = weatherCache.keys().next().value;
    weatherCache.delete(oldestKey);
  }

  weatherCache.set(key, {
    value,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
};

export const getWeather = async (latitude, longitude, { signal } = {}) => {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("Invalid location coordinates");
  }

  const cacheKey = `${latitude.toFixed(3)},${longitude.toFixed(3)}`;
  const cached = getCachedWeather(cacheKey);
  if (cached) {
    return cached;
  }

  const url = new URL(BASE_URL);
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set("current", "temperature_2m,weather_code");

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch weather data");
  }

  const data = await response.json();

  if (
    !data.current ||
    typeof data.current.temperature_2m !== "number" ||
    typeof data.current.weather_code !== "number"
  ) {
    throw new Error("Weather data not found");
  }

  const result = {
    temperature: data.current.temperature_2m,
    weatherCode: data.current.weather_code,
  };

  setCachedWeather(cacheKey, result);

  return result;
};
