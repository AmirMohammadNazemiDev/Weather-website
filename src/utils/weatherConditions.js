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
    glowPrimary: "bg-amber-200/35",
    glowSecondary: "bg-sky-300/30",
    overlay: "from-sky-950/35 via-slate-950/15 to-sky-950/45",
    badgeDot: "bg-amber-300",
  },
  cloudy: {
    name: "Cloudy",
    background: cloudyBackground,
    icon: cloudyIcon,
    glowPrimary: "bg-slate-200/30",
    glowSecondary: "bg-sky-200/20",
    overlay: "from-slate-950/40 via-slate-950/20 to-slate-950/50",
    badgeDot: "bg-slate-200",
  },
  rainy: {
    name: "Rainy",
    background: rainyBackground,
    icon: rainyIcon,
    glowPrimary: "bg-cyan-300/25",
    glowSecondary: "bg-blue-400/25",
    overlay: "from-slate-950/45 via-slate-950/20 to-slate-950/55",
    badgeDot: "bg-cyan-300",
  },
  snowy: {
    name: "Snowy",
    background: snowyBackground,
    icon: snowyIcon,
    glowPrimary: "bg-white/35",
    glowSecondary: "bg-cyan-200/25",
    overlay: "from-slate-900/45 via-slate-900/25 to-slate-950/55",
    badgeDot: "bg-sky-200",
  },
  stormy: {
    name: "Stormy",
    background: stormyBackground,
    icon: stormyIcon,
    glowPrimary: "bg-indigo-300/30",
    glowSecondary: "bg-violet-400/25",
    overlay: "from-slate-950/40 via-slate-950/20 to-slate-950/60",
    badgeDot: "bg-indigo-300",
  },
  windy: {
    name: "Windy",
    background: windyBackground,
    icon: windyIcon,
    glowPrimary: "bg-teal-200/30",
    glowSecondary: "bg-slate-200/25",
    overlay: "from-slate-950/40 via-slate-950/20 to-slate-950/50",
    badgeDot: "bg-teal-200",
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
