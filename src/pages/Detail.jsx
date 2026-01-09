import { useSelector } from "react-redux";

export default function Detail() {
  const { data } = useSelector((state) => state.weather);

  if (!data) return <p className="text-center mt-10">Search a city first.</p>;

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 rounded shadow bg-white">
      <h1 className="text-2xl font-bold mb-3">{data.name} Detailed Weather</h1>

      <p>Temperature: {data.main.temp}°C</p>
      <p>Feels Like: {data.main.feels_like}°C</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Pressure: {data.main.pressure} hPa</p>
      <p>Wind Speed: {data.wind.speed} m/s</p>
    </div>
  );
}
