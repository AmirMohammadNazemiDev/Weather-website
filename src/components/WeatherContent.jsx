import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import Loading from "./Loading";
import { useWeather } from "../hooks/useWeather";

function WeatherContent() {
  const { weather, loading, error, searchWeather, clearError } =
    useWeather("Tehran");

  return (
    <>
      <main
        className={`min-h-screen w-full bg-slate-900 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 bg-cover bg-center bg-no-repeat px-5 py-8 text-white transition-all duration-300 ${
          loading ? "blur-[4px]" : ""
        }`}
        style={{
          backgroundImage: weather
            ? `url(${weather.condition.background})`
            : undefined,
        }}
      >
        <div className="mx-auto w-full max-w-sm pt-16">
          <SearchBar onSearch={searchWeather} isLoading={loading} />

          {error && (
            <div
              role="alert"
              className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-red-300/30 bg-red-500/20 px-4 py-3 text-sm text-white shadow-lg backdrop-blur-md"
            >
              <span>{error}</span>
              <button
                type="button"
                onClick={clearError}
                aria-label="Dismiss error"
                className="cursor-pointer rounded-lg px-2 py-0.5 text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                ×
              </button>
            </div>
          )}

          <div className="mt-14">
            <WeatherCard weather={weather} />
          </div>
        </div>
      </main>

      {loading && <Loading />}
    </>
  );
}

export default WeatherContent;
