// app.js - frontend logic
const $ = id => document.getElementById(id);
const cityInput = $('cityInput');
const searchBtn = $('searchBtn');
const geoBtn = $('geoBtn');
const result = $('result');
const errorBox = $('error');

const showError = msg => {
  errorBox.textContent = msg;
  errorBox.classList.remove('hidden');
  result.classList.add('hidden');
};

const clearError = () => {
  errorBox.textContent = '';
  errorBox.classList.add('hidden');
};

const renderWeather = data => {
  clearError();
  if (!data) return showError('No data returned');

  $('loc').textContent = `${data.name}, ${data.sys?.country || ''}`;
  $('temp').textContent = `${Math.round(data.main.temp)}°C`;
  $('desc').textContent = data.weather?.[0]?.description || '';
  $('feels').textContent = `${Math.round(data.main.feels_like)}°C`;
  $('humidity').textContent = data.main.humidity;
  $('wind').textContent = data.wind.speed;

  result.classList.remove('hidden');
};

const fetchWeatherByCity = async city => {
  try {
    clearError();
    const resp = await fetch(`/api/weather?q=${encodeURIComponent(city)}`);
    if (!resp.ok) throw new Error('City not found');
    const data = await resp.json();
    renderWeather(data);
  } catch (err) {
    showError(err.message || 'Failed to fetch weather');
  }
};

const fetchWeatherByCoords = async (lat, lon) => {
  try {
    clearError();
    const resp = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
    if (!resp.ok) throw new Error('Location not found');
    const data = await resp.json();
    renderWeather(data);
  } catch (err) {
    showError(err.message || 'Failed to fetch weather');
  }
};

searchBtn.addEventListener('click', () => {
  const q = cityInput.value.trim();
  if (!q) return showError('Type a city name');
  fetchWeatherByCity(q);
});

cityInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') searchBtn.click();
});

geoBtn.addEventListener('click', () => {
  if (!navigator.geolocation) return showError('Geolocation is not supported in your browser');
  navigator.geolocation.getCurrentPosition(
    pos => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
    err => showError('Unable to get your location')
  );
});

// Optional: load a default city on first load
window.addEventListener('load', () => fetchWeatherByCity('Mumbai'));
