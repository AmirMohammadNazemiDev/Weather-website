import { useState } from "react";

function SearchBar({ onSearch, isLoading = false }) {
  const [city, setCity] = useState("");
  const trimmedCity = city.trim();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!trimmedCity || isLoading) {
      return;
    }

    onSearch(trimmedCity);
    setCity("");
  };

  return (
    <form onSubmit={handleSubmit} role="search" className="w-full">
      <div className="group flex items-center gap-2 rounded-2xl border border-white/25 bg-slate-950/25 p-1.5 pl-3.5 shadow-[0_10px_32px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 focus-within:border-white/50 focus-within:bg-slate-950/35 focus-within:shadow-[0_14px_40px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.4)]">
        {/* Search Icon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4.5 w-4.5 shrink-0 text-white/65 transition-colors duration-200 group-focus-within:text-white"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          aria-label="Search city"
          autoComplete="off"
          enterKeyHint="search"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-white placeholder-white/60 outline-none"
        />

        {city && !isLoading && (
          <button
            type="button"
            onClick={() => setCity("")}
            aria-label="Clear search input"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/65 transition hover:bg-white/15 hover:text-white active:scale-90"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        )}

        <button
          type="submit"
          disabled={!trimmedCity || isLoading}
          className="flex h-10 sm:h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/20 px-4 sm:px-5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:bg-white/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
        >
          {isLoading ? (
            <span
              aria-hidden="true"
              className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white"
            />
          ) : (
            <span>Search</span>
          )}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
