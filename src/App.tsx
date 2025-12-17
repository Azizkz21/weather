import { useWeather } from "./hooks/useWeather";
import { formatDate } from "./utils/formatDate";
import { icons } from "./icon";

export default function App() {
  const { weather, loading, error, setCity } = useWeather("London");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const date = weather ? formatDate(weather.dt) : null;

  function changeLocation() {
    const cityName = prompt("Enter city name");
    if (cityName) setCity(cityName);
  }

  return (
    <div className="flex items-center justify-center h-full mx-auto my-auto lg:container">
      <div className="relative">
        <img src={icons.weatherBg} width={493} height={666} alt="weather img" />
        <div className="absolute z-10 flex flex-col gap-4 top-10 left-8">
          {weather && (
            <>
              <p className="font-sans text-4xl font-bold text-white">{date?.day}</p>
              <p className="font-sans text-2xl font-medium text-white">{date?.fullDate}</p>
              <span className="flex items-center gap-2">
                <img src={icons.location} width={27} height={27} alt="location" />
                <b className="font-sans text-xl font-semibold text-white">{weather.name}</b>
              </span>
            </>
          )}
        </div>

        <div className="absolute z-10 flex flex-col gap-4 bottom-10 left-8">
          <img
            src={`https:${weather?.weather[0].icon}`}
            alt={weather?.weather[0].description}
            width={100}
            height={100}
          />
          <p className="font-sans text-5xl font-bold text-white">{weather?.main.temp}°C</p>
          <p className="font-sans text-3xl font-bold text-white">{weather?.weather[0].main}</p>
        </div>
      </div>

      <div className="flex flex-col gap-16 px-12 bg-card py-14 rounded-r-3xl">
        <ul className="flex flex-col gap-4">
          <li className="flex items-center justify-between gap-16">
            <p className="font-sans text-3xl font-bold text-white uppercase">PRECIPITATION</p>
            <p className="font-sans text-3xl font-medium text-white">{weather?.rain ?? 0} mm</p>
          </li>
          <li className="flex items-center justify-between gap-16">
            <p className="font-sans text-3xl font-bold text-white uppercase">HUMIDITY</p>
            <p className="font-sans text-3xl font-medium text-white">{weather?.main.humidity}%</p>
          </li>
          <li className="flex items-center justify-between gap-16">
            <p className="font-sans text-3xl font-bold text-white uppercase">WIND</p>
            <p className="font-sans text-3xl font-medium text-white">{weather?.wind.speed} km/h</p>
          </li>
        </ul>

        <ul className="grid w-full grid-cols-4 gap-4">
          {weather?.forecast.forecastday.map((day, index) => (
            <li key={index} className="flex flex-col items-center justify-center gap-5 px-6 py-3 rounded-lg bg-black2">
              <span className="block w-12 h-12">
                <img src={`https:${day.day.condition.icon}`} alt={day.day.condition.text} width={100} height={100} />
              </span>
              <p className="font-sans text-xl font-normal text-white">
                {new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
              </p>
              <p className="font-sans text-xl font-bold text-white">{Math.round(day.day.avgtemp_c)}°C</p>
            </li>
          ))}
        </ul>

        <button
          onClick={changeLocation}
          className="flex items-center justify-center gap-1 px-1 py-3 font-sans text-xl font-semibold text-white rounded-lg shadow-lg bg-gradient-custom"
        >
          <img src={icons.location} width={33} height={33} alt="location" />
          Change Location
        </button>
      </div>
    </div>
  );
}
