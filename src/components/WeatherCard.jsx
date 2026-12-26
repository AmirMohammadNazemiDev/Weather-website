function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  const roundedTemperature = Math.round(weather.temperature);
  const { condition } = weather;

  return (
    <section
      aria-label="Current weather"
      className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-white/30 bg-slate-950/20 p-6 sm:p-8 text-white shadow-[0_24px_70px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.45)] backdrop-blur-2xl backdrop-saturate-150 transition-transform duration-500 ease-out sm:hover:-translate-y-1 animate-[cardEnter_520ms_cubic-bezier(0.22,1,0.36,1)_both]"
    >
      {/* Top Specular Glass Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] bg-linear-to-br from-white/25 via-white/5 to-transparent"
      />

      {/* Subtle Bottom Depth Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] bg-linear-to-t from-slate-950/25 via-transparent to-transparent"
      />

      {/* Dynamic Weather Ambient Glows */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-colors duration-700 ${condition.glowPrimary}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full blur-3xl transition-colors duration-700 ${condition.glowSecondary}`}
      />

      <div className="relative z-10 flex min-h-[290px] sm:min-h-[320px] flex-col justify-between">
        {/* Location Header */}
        <header className="flex flex-col items-center text-center animate-[itemRise_450ms_cubic-bezier(0.22,1,0.36,1)_60ms_both]">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur-md">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3 w-3 text-white/85"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Current Location</span>
          </div>

          <h1 className="mt-3 max-w-full break-words text-[clamp(1.9rem,7.5vw,2.65rem)] font-bold leading-tight tracking-[-0.03em] drop-shadow-[0_4px_18px_rgba(0,0,0,0.3)]">
            {weather.city}
          </h1>

          {weather.country && (
            <p className="mt-1 text-sm sm:text-base font-medium tracking-wide text-white/80 drop-shadow-sm">
              {weather.country}
            </p>
          )}
        </header>

        {/* Main Temperature */}
        <div
          className="my-7 sm:my-8 flex items-start justify-center animate-[itemRise_500ms_cubic-bezier(0.22,1,0.36,1)_120ms_both]"
          aria-label={`${roundedTemperature} degrees Celsius`}
        >
          <span className="text-[clamp(4.6rem,21vw,6.25rem)] font-extralight leading-[0.88] tracking-[-0.06em] tabular-nums drop-shadow-[0_10px_28px_rgba(0,0,0,0.32)]">
            {roundedTemperature}
          </span>

          <span
            aria-hidden="true"
            className="ml-1 mt-1 sm:mt-2 text-3xl sm:text-4xl font-light text-white/85"
          >
            °
          </span>
        </div>

        {/* Condition Pill */}
        <div className="flex justify-center animate-[itemRise_520ms_cubic-bezier(0.22,1,0.36,1)_180ms_both]">
          <div className="inline-flex items-center gap-3.5 sm:gap-4 rounded-full border border-white/25 bg-white/12 px-5 py-2 sm:px-6 sm:py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-md">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className={`h-2 w-2 rounded-full shadow-[0_0_10px_currentColor] ${condition.badgeDot}`}
              />
              <span className="text-lg sm:text-[1.35rem] font-semibold tracking-tight drop-shadow-sm">
                {condition.name}
              </span>
            </span>

            <img
              src={condition.icon}
              alt={condition.name}
              decoding="async"
              className="h-11 w-11 sm:h-13 sm:w-13 animate-[floatSlow_4s_ease-in-out_infinite] drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;
