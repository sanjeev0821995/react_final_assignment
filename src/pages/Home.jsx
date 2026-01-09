import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";

export default function Home() {
  const weatherData = useSelector((state) => state.weather.data);

  return (
    <>
      <Navbar />
      <SearchBar />
      {weatherData && <WeatherCard weather={weatherData} />}
    </>
  );
}
