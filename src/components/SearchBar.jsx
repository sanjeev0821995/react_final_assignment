import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchWeatherByCity } from "../features/weather/weatherSlice";

export default function SearchBar() {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();

  const handleSearch = () => {
    if (city.trim() === "") return;
    dispatch(fetchWeatherByCity(city));
  };

  return (
    <div className="flex gap-2 my-6 justify-center">
      <input
        type="text"
        className="border rounded px-3 py-2 w-60"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleSearch}
      >
        Search
      </button>
    </div>
  );
}
