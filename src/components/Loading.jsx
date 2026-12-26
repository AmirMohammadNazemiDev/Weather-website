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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/30 px-4 backdrop-blur-xs"
    >
      <div className="flex flex-col items-center rounded-3xl border border-white/25 bg-slate-950/40 px-9 py-7 shadow-[0_24px_64px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-2xl backdrop-saturate-150 animate-[cardEnter_260ms_ease-out_both]">
        <div className="relative flex h-24 w-24 items-center justify-center">
          {/* Ambient Pulse Glow */}
          <div
            aria-hidden="true"
            className="absolute h-20 w-20 animate-pulse rounded-full bg-sky-200/25 blur-2xl"
          />

          {/* Current Icon */}
          <img
            key={currentIcon}
            src={weatherIcons[currentIcon]}
            alt="Loading weather"
            className="absolute h-20 w-20 animate-[fadeIn_1s_ease-in-out] drop-shadow-[0_8px_18px_rgba(0,0,0,0.3)]"
          />

          {/* Preload Next Icon */}
          <img
            src={weatherIcons[nextIcon]}
            alt=""
            aria-hidden="true"
            className="absolute h-20 w-20 opacity-0"
          />
        </div>

        <p className="mt-4 text-sm font-medium tracking-wide text-white/90">
          Loading weather...
        </p>

        {/* Shimmer Progress Bar */}
        <div
          aria-hidden="true"
          className="mt-3.5 h-1 w-28 overflow-hidden rounded-full bg-white/15"
        >
          <div className="h-full w-1/2 rounded-full bg-linear-to-r from-transparent via-white/85 to-transparent animate-[shimmerSlide_1.4s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}

export default Loading;
