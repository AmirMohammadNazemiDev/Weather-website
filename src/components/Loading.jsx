import { useEffect, useState } from "react";

import { weatherIcons } from "../utils/weatherConditions";

function Loading() {
  const [currentIcon, setCurrentIcon] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIcon((prev) => (prev + 1) % weatherIcons.length);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const nextIcon = (currentIcon + 1) % weatherIcons.length;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/15"
    >
      <div className="flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center">
          {/* Glow */}
          <div
            aria-hidden="true"
            className="absolute h-20 w-20 rounded-full bg-white/20 blur-2xl"
          />

          {/* Current Icon */}
          <img
            key={currentIcon}
            src={weatherIcons[currentIcon]}
            alt="Loading weather"
            className="absolute h-20 w-20 animate-[fadeIn_1s_ease-in-out]"
          />

          {/* Preload Next Icon */}
          <img
            src={weatherIcons[nextIcon]}
            alt=""
            aria-hidden="true"
            className="absolute h-20 w-20 opacity-0"
          />
        </div>

        <p className="mt-6 text-sm font-medium tracking-wide text-white/90 drop-shadow-lg">
          Loading weather...
        </p>
      </div>
    </div>
  );
}

export default Loading;
