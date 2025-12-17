export const API_KEY = "17afc988db404ced973154148251412";

export interface DailyForecast {
  date: string;
  day: {
    avgtemp_c: number;
    condition: { text: string; icon: string };
  };
}

export interface WeatherData {
  name: string;
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: { speed: number };
  rain?: number;
  forecast: {
    forecastday: DailyForecast[];
  };
}

export async function getWeatherByCity(
  city: string
): Promise<WeatherData> {
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=5`
  );
  if (!res.ok) throw new Error(`${res.status}, ${res.statusText}`);
  const data = await res.json();
  const formattedData: WeatherData = {
    name: data.location.name,
    dt: data.location.localtime_epoch,
    main: {
      temp: data.current.temp_c,
      feels_like: data.current.feelslike_c,
      humidity: data.current.humidity,
    },
    weather: [
      {
        main: data.current.condition.text,
        description: data.current.condition.text,
        icon: data.current.condition.icon,
      },
    ],
    wind: { speed: data.current.wind_kph },
    rain: data.current.precip_mm,
    forecast: data.forecast,
  };

  return formattedData;
}
