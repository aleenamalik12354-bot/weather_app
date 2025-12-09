import React, { useState } from 'react';
import { getWeather } from '../services/weatherApi';
import { FaSearch, FaTrash, FaPlus } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const [city, setCity] = useState('');
    const [citiesData, setCitiesData] = useState([]);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!city) return;
        try {
            setError('');
            // Check if already added
            if (citiesData.some(c => c.name.toLowerCase() === city.toLowerCase())) {
                setError('City already added');
                return;
            }
            const data = await getWeather(city);
            setCitiesData([...citiesData, data]);
            setCity('');
        } catch (err) {
            setError('City not found');
        }
    };

    const removeCity = (name) => {
        setCitiesData(citiesData.filter(c => c.name !== name));
    };

    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">Weather Dashboard</h2>

            <form onSubmit={handleSearch} className="flex gap-4 justify-center mb-10">
                <div className="relative w-full max-w-md">
                    <input
                        type="text"
                        placeholder="Search City..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-full py-3 px-6 pl-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:bg-white/15"
                    />
                    <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg transform hover:scale-105 transition-all flex items-center gap-2">
                    <FaPlus /> Add City
                </button>
            </form>
            {error && <p className="text-red-400 text-center mb-6">{error}</p>}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {citiesData.map((data) => (
                        <motion.div
                            key={data.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            layout
                            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 relative group hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300"
                        >
                            <button
                                onClick={() => removeCity(data.name)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <FaTrash />
                            </button>

                            <h3 className="text-2xl font-bold text-white mb-1">{data.name}</h3>
                            <p className="text-sm text-gray-300 mb-4">{data.sys.country}</p>

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200">{Math.round(data.main.temp)}°</p>
                                    <p className="text-purple-200 capitalize">{data.weather[0].description}</p>
                                </div>
                                <img
                                    src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                                    alt={data.weather[0].description}
                                    className="w-16 h-16 drop-shadow-lg"
                                />
                            </div>

                            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-sm text-gray-300">
                                <span>H: {Math.round(data.main.temp_max)}°</span>
                                <span>L: {Math.round(data.main.temp_min)}°</span>
                                <span>Hum: {data.main.humidity}%</span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {citiesData.length === 0 && (
                <div className="text-center text-gray-500 mt-10">
                    <p>No cities added yet. Search to track weather.</p>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
