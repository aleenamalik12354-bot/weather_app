import axios from 'axios';

// Open-Meteo APIs (No API key required)
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// Helper to map WMO weather codes to OpenWeatherMap-like descriptions and icons
const getWeatherCondition = (code) => {
    // Codes: 0=Clear, 1-3=Cloudy, 45/48=Fog, 51-67=Drizzle/Rain, 71-77=Snow, 95-99=Thunderstorm
    if (code === 0) return { description: 'clear sky', icon: '01d' };
    if (code >= 1 && code <= 3) return { description: 'partly cloudy', icon: '03d' };
    if (code === 45 || code === 48) return { description: 'foggy', icon: '50d' };
    if (code >= 51 && code <= 67) return { description: 'rainy', icon: '09d' };
    if (code >= 71 && code <= 77) return { description: 'snow', icon: '13d' };
    if (code >= 95 && code <= 99) return { description: 'thunderstorm', icon: '11d' };
    return { description: 'unknown', icon: '03d' };
};

export const getWeather = async (city) => {
    try {
        // Step 1: Geocoding - Convert city name to Latitude/Longitude
        const geoResponse = await axios.get(GEOCODING_URL, {
            params: {
                name: city,
                count: 1,
                language: 'en',
                format: 'json'
            }
        });

        if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
            throw new Error("City not found");
        }

        const location = geoResponse.data.results[0];
        const { latitude, longitude, name: cityName, country_code } = location;

        // Step 2: Fetch Weather Data using Lat/Lon
        // We include daily variables to get min/max temp which Dashboard needs
        const weatherResponse = await axios.get(WEATHER_URL, {
            params: {
                latitude: latitude,
                longitude: longitude,
                current: 'temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,wind_speed_10m,weather_code',
                daily: 'temperature_2m_max,temperature_2m_min',
                timezone: 'auto'
            }
        });

        const current = weatherResponse.data.current;
        const daily = weatherResponse.data.daily;
        const condition = getWeatherCondition(current.weather_code);

        // Step 3: Adapt Data to match OpenWeatherMap format for the frontend
        return {
            name: cityName,
            coord: {
                lat: latitude,
                lon: longitude
            },
            sys: {
                country: country_code // e.g. "US", "PK"
            },
            main: {
                temp: current.temperature_2m,
                humidity: current.relative_humidity_2m,
                pressure: current.surface_pressure,
                feels_like: current.apparent_temperature,
                temp_max: daily.temperature_2m_max[0],
                temp_min: daily.temperature_2m_min[0]
            },
            wind: {
                speed: current.wind_speed_10m
            },
            weather: [{
                description: condition.description,
                icon: condition.icon
            }]
        };

    } catch (error) {
        console.error("Error fetching weather:", error);
        throw error;
    }
};

export const getForecast = async (city) => {
    // Simplified forecast implementation if needed, or placeholder
    return null;
}
