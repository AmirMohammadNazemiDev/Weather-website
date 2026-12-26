import { useEffect, useRef, useState } from "react";

import { searchCity } from "../services/geocodingService";
import { getWeather } from "../services/weatherService";
import { getWeatherConditionData } from "../utils/weatherConditions";

const DEFAULT_CITY = "Tehran";

const preloadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve;
    img.src = src;
  });

const getErrorMessage = (error) => {
  if (error instanceof TypeError) {
    return "Network error. Please check your internet connection.";
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Something went wrong while fetching weather data.";
};

const fetchCityWeather = async (city, signal) => {
  const cityData = await searchCity(city, { signal });
  const weatherData = await getWeather(cityData.latitude, cityData.longitude, {
    signal,
  });

  const condition = getWeatherConditionData(weatherData.weatherCode);
  await preloadImage(condition.background);

  if (signal.aborted) {
    throw new DOMException("The request was aborted.", "AbortError");
  }

  return {
    city: cityData.name,
    country: cityData.country,
    temperature: weatherData.temperature,
    weatherCode: weatherData.weatherCode,
    condition,
  };
};

export function useWeather(initialCity = DEFAULT_CITY) {
  const [weatherState, setWeatherState] = useState({
    current: null,
    previousBackground: null,
  });
  const [loading, setLoading] = useState(Boolean(initialCity));
  const [error, setError] = useState("");
  const abortControllerRef = useRef(null);

  const commitWeather = (nextWeather) => {
    setWeatherState((prev) => ({
      current: nextWeather,
      previousBackground:
        prev.current &&
        prev.current.condition.background !== nextWeather.condition.background
          ? prev.current.condition.background
          : prev.previousBackground,
    }));
  };

  const searchWeather = async (city) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError("");

    try {
      const nextWeather = await fetchCityWeather(city, controller.signal);
      if (
        abortControllerRef.current === controller &&
        !controller.signal.aborted
      ) {
        commitWeather(nextWeather);
      }
    } catch (err) {
      if (err?.name === "AbortError") {
        return;
      }

      if (abortControllerRef.current === controller) {
        setError(getErrorMessage(err));
      }
    } finally {
      if (
        abortControllerRef.current === controller &&
        !controller.signal.aborted
      ) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    if (!initialCity) {
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    fetchCityWeather(initialCity, controller.signal)
      .then((nextWeather) => {
        if (
          abortControllerRef.current === controller &&
          !controller.signal.aborted
        ) {
          commitWeather(nextWeather);
          setError("");
        }
      })
      .catch((err) => {
        if (err?.name === "AbortError") {
          return;
        }

        if (abortControllerRef.current === controller) {
          setError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (
          abortControllerRef.current === controller &&
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, [initialCity]);

  const clearError = () => setError("");

  return {
    weather: weatherState.current,
    previousBackground: weatherState.previousBackground,
    loading,
    error,
    searchWeather,
    clearError,
  };
}
