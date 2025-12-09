import React, { useEffect, useState } from 'react';
import { getWeather } from '../services/weatherApi';
import { FaTemperatureHigh, FaWind, FaTint, FaSun, FaCloud } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Home = () => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const data = await getWeather('Wah Cantt');
                setWeather(data);
            } catch (err) {
                setError('Failed to load weather data');
            } finally {
                setLoading(false);
            }
        };
        fetchWeather();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-full text-white">Loading...</div>;
    if (error) return <div className="flex justify-center items-center h-full text-red-500">{error}</div>;

    return (
        <div className="flex flex-col items-center justify-center pt-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-3xl bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 text-center"
            >
                <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-md">
                    {weather.name}
                </h1>
                <p className="text-xl text-cyan-200 capitalize mb-6">{weather.weather[0].description}</p>

                <div className="flex justify-center items-center mb-8">
                    <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                        alt="weather icon"
                        className="h-32 w-32 drop-shadow-lg"
                    />
                    <div className="text-7xl font-bold ml-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-100">
                        {Math.round(weather.main.temp)}°C
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                    <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md flex flex-col items-center gap-2 hover:bg-white/10 transition">
                        <FaTint className="text-blue-400 text-2xl" />
                        <span className="text-sm text-gray-300">Humidity</span>
                        <span className="text-lg font-bold">{weather.main.humidity}%</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md flex flex-col items-center gap-2 hover:bg-white/10 transition">
                        <FaWind className="text-gray-400 text-2xl" />
                        <span className="text-sm text-gray-300">Wind Speed</span>
                        <span className="text-lg font-bold">{weather.wind.speed} m/s</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md flex flex-col items-center gap-2 hover:bg-white/10 transition">
                        <FaTemperatureHigh className="text-orange-400 text-2xl" />
                        <span className="text-sm text-gray-300">Feels Like</span>
                        <span className="text-lg font-bold">{Math.round(weather.main.feels_like)}°C</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md flex flex-col items-center gap-2 hover:bg-white/10 transition">
                        <FaCloud className="text-white text-2xl" />
                        <span className="text-sm text-gray-300">Pressure</span>
                        <span className="text-lg font-bold">{weather.main.pressure} hPa</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Home;
