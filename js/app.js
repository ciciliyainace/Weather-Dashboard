const weatherCard = document.getElementById('weather-card');
const forecastPanel = document.getElementById('forecast-panel');
const loader = document.getElementById('loader');
const errorCard = document.getElementById('error-card');
const searchButton = document.getElementById('search-button');
const cityInput = document.getElementById('city-input');
const recentSearchesContainer = document.getElementById('recent-searches');
const themeToggle = document.getElementById('theme-toggle');
const appShell = document.querySelector('.app-shell');

const uiElements = {
  locationName: document.getElementById('location-name'),
  weatherCondition: document.getElementById('weather-condition'),
  weatherIcon: document.getElementById('weather-icon'),
  temperature: document.getElementById('temperature'),
  feelsLike: document.getElementById('feels-like'),
  humidity: document.getElementById('humidity'),
  pressure: document.getElementById('pressure'),
  windSpeed: document.getElementById('wind-speed'),
  visibility: document.getElementById('visibility'),
  cityName: document.getElementById('city-name'),
  countryName: document.getElementById('country-name'),
  latitude: document.getElementById('latitude'),
  longitude: document.getElementById('longitude'),
};

const recentSearchesKey = 'weather-dashboard-recent-searches';
const themeKey = 'weather-dashboard-theme';
const maxRecent = 5;

function setTheme(theme) {
  appShell.dataset.theme = theme;
  localStorage.setItem(themeKey, theme);
  themeToggle.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.querySelector('.theme-text').textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}

function loadTheme() {
  const savedTheme = localStorage.getItem(themeKey) || 'light';
  setTheme(savedTheme);
}

function showLoader() {
  loader.classList.remove('hidden');
  errorCard.classList.add('hidden');
  weatherCard.classList.add('hidden');
  forecastPanel.classList.add('hidden');
}

function hideLoader() {
  loader.classList.add('hidden');
}

function showError(message) {
  hideLoader();
  errorCard.textContent = message;
  errorCard.classList.remove('hidden');
  weatherCard.classList.add('hidden');
  forecastPanel.classList.add('hidden');
}

function clearError() {
  errorCard.classList.add('hidden');
  errorCard.textContent = '';
}

function formatTemperature(value) {
  return `${Math.round(value)}°C`;
}

function formatVisibility(value) {
  return `${Math.round(value / 1000)} km`;
}

function getWeatherIcon(code) {
  return `https://openweathermap.org/img/wn/${code}@2x.png`;
}

function saveRecentSearch(city) {
  const stored = JSON.parse(localStorage.getItem(recentSearchesKey) || '[]');
  const normalized = city.trim();
  if (!normalized) return;
  const updated = [normalized, ...stored.filter(item => item.toLowerCase() !== normalized.toLowerCase())];
  localStorage.setItem(recentSearchesKey, JSON.stringify(updated.slice(0, maxRecent)));
  renderRecentSearches();
}

function loadRecentSearches() {
  const stored = JSON.parse(localStorage.getItem(recentSearchesKey) || '[]');
  return Array.isArray(stored) ? stored : [];
}

function renderRecentSearches() {
  const searches = loadRecentSearches();
  if (!searches.length) {
    recentSearchesContainer.innerHTML = '';
    return;
  }
  recentSearchesContainer.innerHTML = searches
    .map(search => `<button class="recent-item" type="button">${search}</button>`)
    .join('');

  recentSearchesContainer.querySelectorAll('.recent-item').forEach(button => {
    button.addEventListener('click', () => searchWeather(button.textContent));
  });
}

function renderForecast(forecastData) {
  if (!forecastData || !forecastData.daily) return;
  const days = forecastData.daily.time.slice(0, 5).map((date, index) => {
    const iconCode = forecastData.daily.weathercode[index];
    const maxTemp = forecastData.daily.temperature_2m_max[index];
    const minTemp = forecastData.daily.temperature_2m_min[index];
    const dayName = new Date(date).toLocaleDateString(undefined, { weekday: 'short' });
    const icon = getWeatherCodeIcon(iconCode);

    return `
      <article class="forecast-item">
        <p>${dayName}</p>
        <img src="${icon}" alt="Forecast icon for ${dayName}" />
        <p>${Math.round(maxTemp)}° / ${Math.round(minTemp)}°</p>
      </article>
    `;
  });

  forecastPanel.innerHTML = `
    <h3>5-Day Forecast</h3>
    <div class="forecast-list">${days.join('')}</div>
  `;
  forecastPanel.classList.remove('hidden');
}

function getWeatherCodeIcon(code) {
  if (code === 0) return 'https://openweathermap.org/img/wn/01d@2x.png';
  if ([1, 2, 3].includes(code)) return 'https://openweathermap.org/img/wn/03d@2x.png';
  if ([45, 48].includes(code)) return 'https://openweathermap.org/img/wn/50d@2x.png';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'https://openweathermap.org/img/wn/09d@2x.png';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'https://openweathermap.org/img/wn/13d@2x.png';
  if ([95, 96, 99].includes(code)) return 'https://openweathermap.org/img/wn/11d@2x.png';
  return 'https://openweathermap.org/img/wn/02d@2x.png';
}

function updateBackground(condition) {
  const normalized = condition.toLowerCase();
  if (normalized.includes('clear')) {
    document.body.style.background = 'radial-gradient(circle at top, rgba(56, 189, 248, 0.18), transparent 40%), linear-gradient(180deg, var(--background) 0%, #dbeafe 100%)';
  } else if (normalized.includes('cloud')) {
    document.body.style.background = 'radial-gradient(circle at top, rgba(148, 163, 184, 0.18), transparent 40%), linear-gradient(180deg, var(--background) 0%, #cbd5e1 100%)';
  } else if (normalized.includes('rain') || normalized.includes('drizzle') || normalized.includes('thunderstorm')) {
    document.body.style.background = 'radial-gradient(circle at top, rgba(59, 130, 246, 0.18), transparent 40%), linear-gradient(180deg, var(--background) 0%, #c7d2fe 100%)';
  } else if (normalized.includes('snow')) {
    document.body.style.background = 'radial-gradient(circle at top, rgba(203, 213, 225, 0.18), transparent 40%), linear-gradient(180deg, var(--background) 0%, #e2e8f0 100%)';
  } else {
    document.body.style.background = 'radial-gradient(circle at top, rgba(37, 99, 235, 0.14), transparent 35%), linear-gradient(180deg, var(--background) 0%, #e2e8f0 100%)';
  }
}

function renderWeather(data) {
  if (!data) return;

  uiElements.locationName.textContent = `${data.name}${data.country ? `, ${data.country}` : ''}`;
  uiElements.weatherCondition.textContent = data.description;
  uiElements.weatherIcon.src = data.iconUrl;
  uiElements.weatherIcon.alt = data.description;
  uiElements.temperature.textContent = formatTemperature(data.temperature);
  uiElements.feelsLike.textContent = formatTemperature(data.feelsLike);
  uiElements.humidity.textContent = `${data.humidity}%`;
  uiElements.pressure.textContent = `${data.pressure} hPa`;
  uiElements.windSpeed.textContent = `${data.windSpeed} m/s`;
  uiElements.visibility.textContent = formatVisibility(data.visibility);
  uiElements.cityName.textContent = data.name;
  uiElements.countryName.textContent = data.country || '--';
  uiElements.latitude.textContent = data.latitude.toFixed(2);
  uiElements.longitude.textContent = data.longitude.toFixed(2);

  weatherCard.classList.remove('hidden');
  errorCard.classList.add('hidden');
  hideLoader();
  updateBackground(data.condition);
}

async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Unable to retrieve location');
  }

  const result = await response.json();
  if (!result.results || result.results.length === 0) {
    throw new Error('City not found');
  }

  return result.results[0];
}

async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&hourly=relativehumidity_2m,pressure_msl,visibility&timezone=auto`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Unable to retrieve weather data');
  }

  return await response.json();
}

function parseCurrentDetails(locationData, weatherData) {
  const current = weatherData.current_weather;
  const timeIndex = weatherData.hourly.time.indexOf(current.time);
  const humidity = weatherData.hourly.relativehumidity_2m[timeIndex] ?? 0;
  const pressure = weatherData.hourly.pressure_msl[timeIndex] ?? 0;
  const visibility = weatherData.hourly.visibility[timeIndex] ?? 0;
  const condition = getWeatherDescription(current.weathercode);
  const iconUrl = getWeatherCodeIcon(current.weathercode);

  return {
    name: locationData.name,
    country: locationData.country || '',
    latitude: locationData.latitude,
    longitude: locationData.longitude,
    temperature: current.temperature,
    feelsLike: current.temperature,
    humidity,
    pressure: Math.round(pressure),
    windSpeed: current.windspeed,
    visibility,
    description: condition,
    iconUrl,
    condition,
  };
}

function getWeatherDescription(code) {
  if (code === 0) return 'Clear sky';
  if ([1, 2, 3].includes(code)) return 'Partly cloudy';
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Cloudy';
}

async function getWeather(city) {
  if (!city) {
    showError('Please enter a city name');
    return;
  }

  showLoader();
  clearError();

  try {
    const locationData = await getCoordinates(city);
    const weatherData = await fetchWeather(locationData.latitude, locationData.longitude);
    const parsedData = parseCurrentDetails(locationData, weatherData);

    renderWeather(parsedData);
    saveRecentSearch(parsedData.name);
    renderForecast(weatherData);
  } catch (error) {
    if (error instanceof TypeError) {
      showError('Network Error. Check your connection.');
    } else {
      showError(error.message);
    }
  }
}

function searchWeather(city) {
  cityInput.value = city;
  getWeather(city);
}

async function loadReverseGeocode(lat, lon) {
  const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to retrieve location');
  }

  const result = await response.json();
  return result.results && result.results.length ? result.results[0] : null;
}

async function loadGeolocationWeather() {
  if (!navigator.geolocation) return;

  navigator.geolocation.getCurrentPosition(
    async position => {
      const { latitude, longitude } = position.coords;
      showLoader();
      clearError();

      try {
        const locationData = await loadReverseGeocode(latitude, longitude);
        const weatherData = await fetchWeather(latitude, longitude);
        const parsedData = parseCurrentDetails(locationData || {
          name: 'Current location',
          country: '',
          latitude,
          longitude,
        }, weatherData);

        renderWeather(parsedData);
        saveRecentSearch(parsedData.name);
        renderForecast(weatherData);
      } catch (error) {
        showError('Unable to retrieve weather data');
      }
    },
    () => {},
    { timeout: 8000 }
  );
}

searchButton.addEventListener('click', () => getWeather(cityInput.value.trim()));
cityInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    getWeather(cityInput.value.trim());
  }
});

document.querySelectorAll('.quick-cities .chip').forEach(button => {
  button.addEventListener('click', () => searchWeather(button.textContent));
});

themeToggle.addEventListener('click', () => {
  const nextTheme = appShell.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
});

window.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  renderRecentSearches();
  loadGeolocationWeather();
});
