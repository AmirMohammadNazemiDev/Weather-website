const BASE_URL = "https://geocoding-api.open-meteo.com/v1/search";
const CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_CACHE_ENTRIES = 50;

const cityCache = new Map();

const getCachedCity = (key) => {
  const entry = cityCache.get(key);
  if (!entry) {
    return null;
  }

  if (Date.now() > entry.expiresAt) {
    cityCache.delete(key);
    return null;
  }

  return entry.value;
};

const setCachedCity = (key, value) => {
  if (cityCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = cityCache.keys().next().value;
    cityCache.delete(oldestKey);
  }

  cityCache.set(key, {
    value,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
};

export const searchCity = async (city, { signal } = {}) => {
  const trimmedCity = typeof city === "string" ? city.trim() : "";

  if (!trimmedCity) {
    throw new Error("Please enter a city name");
  }

  const cacheKey = trimmedCity.toLowerCase();
  const cached = getCachedCity(cacheKey);
  if (cached) {
    return cached;
  }

  const url = new URL(BASE_URL);
  url.searchParams.set("name", trimmedCity);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch city data");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${trimmedCity}" not found`);
  }

  const { latitude, longitude, name, country, admin1 } = data.results[0];

  const result = {
    latitude,
    longitude,
    name,
    country: country || admin1 || "",
  };

  setCachedCity(cacheKey, result);

  return result;
};
