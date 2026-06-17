# Weather Dashboard

A modern, responsive Weather Dashboard built with HTML5, CSS3, and Vanilla JavaScript. The app fetches live weather data from OpenWeatherMap and displays current conditions, location details, a 5-day forecast, recent searches, dark mode support, and responsive UI design.

## Features

- Search weather by city name
- Responsive layout using CSS Grid and Flexbox
- Dark mode with localStorage persistence
- Dynamic weather cards and forecast
- Loader state and friendly error handling
- Recent search history stored in localStorage
- Geolocation-based weather retrieval
- Accessible markup with ARIA attributes

## Files

- `index.html` — main page structure
- `css/style.css` — styling and responsive design
- `js/app.js` — async fetch logic and UI updates

## Setup

1. Open the project in your browser or a local dev server.
2. Replace `YOUR_OPENWEATHERMAP_API_KEY` in `js/app.js` with your OpenWeatherMap API key.
3. Use the search input or quick city buttons to fetch weather.

## API Notes

- Current weather uses OpenWeatherMap `weather` endpoint.
- Forecast uses Open-Meteo `forecast` endpoint.

## Usage

- Enter a city name and click **Search** or press **Enter**.
- Use the Dark Mode toggle to switch themes.
- Recent searches appear below the search form.
- If location permission is granted, the dashboard loads local weather automatically.

## Responsive Support

Designed for mobile-first screens, tablets, and desktop sizes with no horizontal scrolling.

## License

This project is free to use and customize.
