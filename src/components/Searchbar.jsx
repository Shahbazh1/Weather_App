import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 justify-center mt-5">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
        className="p-2 rounded-lg border border-gray-300 w-60"
      />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
