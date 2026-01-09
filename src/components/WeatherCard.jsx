// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";

// export default function WeatherCard() {
//   const { data, status } = useSelector((state) => state.weather);

//   if (status === "loading") return <p className="text-center">Loading...</p>;
//   if (!data) return null;

//   return (
//     <Link to="/detail">
//       <div className="mx-auto w-80 p-6 rounded-xl shadow bg-white cursor-pointer hover:scale-105 transition">
//         <h2 className="text-xl font-bold">{data.name}</h2>
//         <p>{data.weather[0].description}</p>

//         <p className="text-5xl font-bold">{Math.round(data.main.temp)}°C</p>
//       </div>
//     </Link>
//   );
// }

export default function WeatherCard({ weather }) {
  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString();
  const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString();

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md mx-auto mt-6">
      
      {/* City & Description */}
      <h2 className="text-2xl font-bold text-gray-800">
        {weather.name}, {weather.sys.country}
      </h2>
      <p className="text-gray-500 capitalize">
        {weather.weather[0].description}
      </p>

      {/* Temperature + Icon */}
      <div className="flex items-center justify-between mt-4">
        <div>
          <p className="text-5xl font-bold text-gray-900">
            {Math.round(weather.main.temp)}°C
          </p>
          <p className="text-sm text-gray-500">
            Feels like {Math.round(weather.main.feels_like)}°C
          </p>
        </div>

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="weather icon"
        />
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-6 text-sm text-gray-700">
        <div className="flex justify-between">
          <span>Min Temp</span>
          <span>{Math.round(weather.main.temp_min)}°C</span>
        </div>

        <div className="flex justify-between">
          <span>Max Temp</span>
          <span>{Math.round(weather.main.temp_max)}°C</span>
        </div>

        <div className="flex justify-between">
          <span>Humidity</span>
          <span>{weather.main.humidity}%</span>
        </div>

        <div className="flex justify-between">
          <span>Pressure</span>
          <span>{weather.main.pressure} hPa</span>
        </div>

        <div className="flex justify-between">
          <span>Wind Speed</span>
          <span>{weather.wind.speed} m/s</span>
        </div>

        <div className="flex justify-between">
          <span>Visibility</span>
          <span>{(weather.visibility / 1000).toFixed(1)} km</span>
        </div>

        <div className="flex justify-between">
          <span>Clouds</span>
          <span>{weather.clouds.all}%</span>
        </div>

        <div className="flex justify-between">
          <span>Sunrise</span>
          <span>{sunrise}</span>
        </div>

        <div className="flex justify-between col-span-2">
          <span>Sunset</span>
          <span>{sunset}</span>
        </div>
      </div>

    </div>
  );
}

