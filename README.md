# Premium Weather Application 🌤️

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 📖 Project Description

A professional, real-time weather application built with modern web technologies. This project is designed to provide accurate weather data for any city worldwide with a stunning, high-performance user interface.

The application uses the **OpenWeatherMap API** to fetch live weather conditions, including temperature, humidity, wind speed, and more. With a **Glassmorphism-inspired design**, the UI is not only functional but also visually immersive, featuring smooth animations and a responsive layout that works perfectly on all devices.

This project is perfect for users who want to check the weather quickly and for developers looking for a reference on integrating APIs with **React** and **Tailwind CSS**.

---

## ✨ Features

-   **🌍 Global Weather Search**: Search for any city in the world to get instant weather updates.
-   **⚡ Real-Time Data**: Live integration with OpenWeatherMap API for up-to-the-minute accuracy.
-   **📊 Comprehensive Metrics**: Displays temperature, humidity, wind speed, atmospheric pressure, and "feels like" temperature.
-   **🎨 Premium UI/UX**:
    -   Modern **Glassmorphism** design with semi-transparent cards.
    -   Fully **responsive layout** for Desktop, Tablet, and Mobile.
    -   Smooth **animations** powered by Framer Motion.
-   **🗺️ Interactive Map**: Visualize weather locations on a dynamic map using Leaflet.
-   **🏘️ Multi-City Dashboard**: Manage a list of favorite cities for quick tracking.

---

## 🛠️ Technologies Used

This project capitalizes on a modern and robust tech stack:

### Frontend
-   **HTML5 & CSS3**: Semantic structure and modern styling.
-   **JavaScript (ES6+)**: Core application logic.
-   **React.js (v19)**: Component-based UI architecure.
-   **Tailwind CSS (v4)**: Utility-first CSS framework for rapid and beautiful styling.
-   **Vite**: Next-generation frontend tooling for blazing fast builds.
-   **Framer Motion**: Production-ready animation library for React.
-   **React Leaflet**: For interactive maps.

### API
-   **OpenWeatherMap API**: The reliable source for global weather data.

---

## 🚀 How to Run the Project

Follow these steps to get the project up and running on your local machine.

### Prerequisites
-   **Node.js** (v16.0.0 or higher recommended)
-   **npm** (Node Package Manager)

### Step-by-Step Guide

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/aleenamalik12354-bot/weather_app.git
    cd weather_app
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start the Development Server**
    ```bash
    npm run dev
    ```

4.  **Launch the App**
    Open your browser and navigate to `http://localhost:5173` to see the app in action.

---

## 🔑 API Setup Instructions

To fetch real-time weather data, you need your own API key.

1.  Go to [OpenWeatherMap](https://openweathermap.org/) and sign up for a free account.
2.  Navigate to the **API Keys** section and generate a new key.
3.  Open the file `src/services/weatherApi.js` in this project.
4.  Replace the placeholder key with your unique API key:
    ```javascript
    const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
    ```
5.  Save the file and restart the server.

---

## 📸 Screenshots

> *Screenshots of the application interface will be added here.*

| Home Dashboard | City Search |
|:---:|:---:|
| *(Image Placeholder)* | *(Image Placeholder)* |
| **Interactive Map** | **Mobile View** |
| *(Image Placeholder)* | *(Image Placeholder)* |

---

## 🔮 Future Improvements

-   [ ] **7-Day Forecast**: Add a weekly prediction feature.
-   [ ] **Theme Switching**: Toggle between Light and Dark modes.
-   [ ] **User Location**: Auto-detect user's location on startup.
-   [ ] **PWA Support**: Convert the app into a Progressive Web App for offline use.

---

## 👤 Author

**Aleena Malik**

-   **GitHub**: [aleenamalik12354-bot](https://github.com/aleenamalik12354-bot)
-   **Project Repo**: [Weather App](https://github.com/aleenamalik12354-bot/weather_app)

---

*This project was created for educational purposes and showcases the power of modern frontend development.*
