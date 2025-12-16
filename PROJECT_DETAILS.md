# Weather App Project Details

## Project Overview
This is a **Premium Weather Application** built with modern web technologies. It provides real-time weather updates with a stunning, glassmorphism-inspired user interface. The app allows users to check weather for a specific default location (Wah Cantt), manage a dashboard of favorite cities, and visualize weather data on an interactive map.

## 🌟 Key Features
1.  **Home Page**:
    -   Displays live weather for **Wah Cantt** by default.
    -   Premium UI with animated weather icons and gradient backgrounds.
    -   Shows Temperature, Humidity, Wind Speed, Feels Like, and Pressure.
    -   Animated entrance effects using `framer-motion`.

2.  **Dashboard**:
    -   Search functionality to find weather for any city worldwide.
    -   **Add City**: Users can add searched cities to their dashboard list.
    -   **Remove City**: Interactive trash icon to remove cities from the list.
    -   Real-time data fetching for all added cities.

3.  **Interactive Map**:
    -   Built with `react-leaflet` and OpenStreetMap.
    -   Users can search for a city to automatically fly the map to that location.
    -   Displays a marker with a popup showing current temperature and weather description.

4.  **Premium UI/UX**:
    -   **Glassmorphism**: Translucent cards with blur effects (`backdrop-blur`).
    -   **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile.
    -   **Animations**: Smooth transitions and hover effects using Tailwind CSS and Framer Motion.
    -   **Navigation**: Sticky navbar with active state highlighting.

## 🛠️ Technology Stack
-   **Frontend Framework**: [React v19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
-   **Routing**: [React Router DOM v7](https://reactrouter.com/)
-   **Map Integration**: [React Leaflet](https://react-leaflet.js.org/) & Leaflet
-   **API Integration**: [Axios](https://axios-http.com/)
-   **Animations**: [Framer Motion](https://www.framer.com/motion/)
-   **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
-   **Weather Data**: [OpenWeatherMap API](https://openweathermap.org/)

## 📂 Project Structure
```
weather-app/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   │   └── Layout.jsx   # Main layout with Navigation bar
│   ├── pages/           # Application pages
│   │   ├── Home.jsx     # Default weather view (Wah Cantt)
│   │   ├── Dashboard.jsx # City management interface
│   │   └── MapPage.jsx  # Map visualization interface
│   ├── services/        # API handling
│   │   └── weatherApi.js # OpenWeatherMap API configuration
│   ├── App.jsx          # Main routing configuration
│   ├── main.jsx         # App entry point
│   └── index.css        # Global styles & Tailwind directives
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite & Tailwind configuration
└── README.md            # Quick start guide
```

## 🚀 How to Run Locally

### Prerequisites
-   Node.js installed (v16 or higher recommended).

### Installation
1.  **Clone the repository**:
    ```bash
    git clone https://github.com/aleenamalik12354-bot/weather_app.git
    cd weather_app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start Development Server**:
    ```bash
    npm run dev
    ```
    The app will basically run at `http://localhost:5173`.

### Building for Production
To create an optimized build for deployment:
```bash
npm run build
```

## 🔗 GitHub Repository
**URL**: [https://github.com/aleenamalik12354-bot/weather_app.git](https://github.com/aleenamalik12354-bot/weather_app.git)

## 🔑 API Configuration
The project uses the **Open-Meteo API**, which is a free and open-source weather API that does **not** require an API key.
-   **Base URL**: `https://api.open-meteo.com/v1`
-   **Features**: No API key needed, unlimited free access for non-commercial projects.

## 🎨 Theme Details
-   **Primary Colors**: Cyan, Blue, Purple, Pink (used in gradients).
-   **Background**: Dark gradient `from-gray-900 to-gray-800`.
-   **Font**: System sans-serif optimized for readability.
