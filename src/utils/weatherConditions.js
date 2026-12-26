import clearBackground from "../assets/images/clear.webp";
import cloudyBackground from "../assets/images/cloudy.webp";
import rainyBackground from "../assets/images/rainy.webp";
import snowyBackground from "../assets/images/snowy.webp";
import stormyBackground from "../assets/images/stormy.webp";
import windyBackground from "../assets/images/windy.webp";

import clearIcon from "@meteocons/svg/fill/clear-day.svg";
import cloudyIcon from "@meteocons/svg/fill/cloudy.svg";
import rainyIcon from "@meteocons/svg/fill/rain.svg";
import snowyIcon from "@meteocons/svg/fill/snow.svg";
import stormyIcon from "@meteocons/svg/fill/thunderstorms.svg";
import windyIcon from "@meteocons/svg/fill/fog.svg";

export const weatherConditions = {
  clear: {
    name: "Clear",
    background: clearBackground,
    icon: clearIcon,
  },
  cloudy: {
    name: "Cloudy",
    background: cloudyBackground,
    icon: cloudyIcon,
  },
  rainy: {
    name: "Rainy",
    background: rainyBackground,
    icon: rainyIcon,
  },
  snowy: {
    name: "Snowy",
    background: snowyBackground,
    icon: snowyIcon,
  },
  stormy: {
    name: "Stormy",
    background: stormyBackground,
    icon: stormyIcon,
  },
  windy: {
    name: "Windy",
    background: windyBackground,
    icon: windyIcon,
  },
};

export const weatherIcons = Object.values(weatherConditions).map(
  (condition) => condition.icon
);

export const getWeatherCondition = (weatherCode) => {
  if (typeof weatherCode !== "number" || Number.isNaN(weatherCode)) {
    return "clear";
  }

  if (weatherCode === 0) {
    return "clear";
  }

  if (weatherCode >= 1 && weatherCode <= 3) {
    return "cloudy";
  }

  if (weatherCode >= 45 && weatherCode <= 48) {
    return "windy";
  }

  if (
    (weatherCode >= 51 && weatherCode <= 67) ||
    (weatherCode >= 80 && weatherCode <= 82)
  ) {
    return "rainy";
  }

  if (
    (weatherCode >= 71 && weatherCode <= 77) ||
    (weatherCode >= 85 && weatherCode <= 86)
  ) {
    return "snowy";
  }

  if (weatherCode >= 95 && weatherCode <= 99) {
    return "stormy";
  }

  return "clear";
};

export const getWeatherConditionData = (weatherCode) =>
  weatherConditions[getWeatherCondition(weatherCode)];
