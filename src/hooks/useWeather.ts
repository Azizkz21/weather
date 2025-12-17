import { useState, useEffect } from "react";
import type { WeatherData } from "../api/weather";
import { getWeatherByCity } from "../api/weather";

export function useWeather(initialCity?: string) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [city, setCity] = useState(initialCity || "");

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setError("");
    getWeatherByCity(city)
      .then((data) => setWeather(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [city]);

  return { weather, loading, error, setCity };
}
