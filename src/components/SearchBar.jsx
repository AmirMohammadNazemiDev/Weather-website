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
    <form
      onSubmit={handleSubmit}
      className="mb-8 flex items-center gap-2"
      role="search"
    >
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search city..."
        aria-label="Search city"
        autoComplete="off"
        enterKeyHint="search"
        spellCheck={false}
        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/60 outline-none backdrop-blur-md transition focus:border-white/40"
      />

      <button
        type="submit"
        disabled={!trimmedCity || isLoading}
        className="cursor-pointer rounded-xl bg-white/20 px-5 py-3 text-white backdrop-blur-md transition hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
