import axios from 'axios';

const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; // Using a public/demo key for dev. Ideally env var.
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getWeather = async (city) => {
    try {
        const response = await axios.get(`${BASE_URL}/weather`, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 404) {
            throw new Error("City not found");
        }
        throw error;
    }
};

export const getForecast = async (city) => { // Optional for dashboard/graphs
    try {
        const response = await axios.get(`${BASE_URL}/forecast`, {
            params: {
                q: city,
                appid: API_KEY,
                units: 'metric',
            },
        });
        return response.data;
    } catch (error) {
        throw error;
    }
}
