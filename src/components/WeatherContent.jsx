import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import Loading from "./Loading";
import { useWeather } from "../hooks/useWeather";

const QUICK_CITIES = ["Tehran", "London", "Tokyo", "New York", "Paris"];

function WeatherContent() {
  const {
    weather,
    previousBackground,
    loading,
    error,
    searchWeather,
    clearError,
  } = useWeather("Tehran");

  const activeBackground = weather?.condition.background ?? null;
  const activeOverlay =
    weather?.condition.overlay ??
    "from-slate-950/35 via-slate-950/15 to-slate-950/50";

  return (
    <>
      <div className="relative min-h-dvh w-full overflow-x-hidden bg-slate-900 bg-linear-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
        {/* Previous Background Layer (underneath during crossfade) */}
        {previousBackground && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${previousBackground})` }}
          />
        )}

        {/* Active Background Layer with Smooth Crossfade & Settle */}
        {activeBackground && (
          <div
            key={activeBackground}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat animate-[bgReveal_750ms_cubic-bezier(0.22,1,0.36,1)_both]"
            style={{ backgroundImage: `url(${activeBackground})` }}
          />
        )}

        {/* Atmospheric Scrim Overlay for Crisp Contrast on Every Photo */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 bg-linear-to-b transition-colors duration-700 ${activeOverlay}`}
        />

        {/* Foreground Content */}
        <main
          className={`relative z-10 mx-auto flex min-h-dvh w-full max-w-[440px] flex-col justify-center px-4 sm:px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] transition-all duration-300 ${
            loading ? "scale-[0.985] blur-[4px]" : "scale-100 blur-0"
          }`}
        >
          <div className="w-full space-y-4 sm:space-y-5">
            <SearchBar onSearch={searchWeather} isLoading={loading} />

            {/* Quick City Glass Pills */}
            <nav
              aria-label="Popular cities"
              className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 py-0.5 sm:justify-center"
            >
              {QUICK_CITIES.map((cityName) => {
                const isActive =
                  weather?.city?.toLowerCase() === cityName.toLowerCase();

                return (
                  <button
                    key={cityName}
                    type="button"
                    disabled={loading}
                    onClick={() => searchWeather(cityName)}
                    className={`min-h-[34px] shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs sm:text-[13px] font-medium backdrop-blur-md transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
                      isActive
                        ? "border-white/55 bg-white/25 text-white shadow-[0_6px_18px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.4)]"
                        : "border-white/20 bg-slate-950/20 text-white/80 hover:border-white/40 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    {cityName}
                  </button>
                );
              })}
            </nav>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="flex items-center justify-between gap-3 rounded-2xl border border-rose-300/35 bg-rose-500/25 px-4 py-3 text-sm text-white shadow-[0_12px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl animate-[alertEnter_260ms_ease-out_both]"
              >
                <div className="flex items-center gap-2.5">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4.5 w-4.5 shrink-0 text-rose-200"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4" />
                    <path d="M12 16h.01" />
                  </svg>
                  <span>{error}</span>
                </div>

                <button
                  type="button"
                  onClick={clearError}
                  aria-label="Dismiss error"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white active:scale-90"
                >
                  ×
                </button>
              </div>
            )}

            {/* Main Weather Card */}
            <div className="pt-2 sm:pt-4">
              <WeatherCard
                key={
                  weather
                    ? `${weather.city}-${weather.country}-${weather.weatherCode}`
                    : "empty"
                }
                weather={weather}
              />
            </div>
          </div>
        </main>
      </div>

      {loading && <Loading />}
    </>
  );
}

export default WeatherContent;
