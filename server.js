// server.js
require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
  console.warn('Warning: OPENWEATHER_API_KEY is not set. Create a .env file from .env.example and add the key.');
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Simple health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// Proxy route: /api/weather?q=London or /api/weather?lat=...&lon=...
app.get('/api/weather', async (req, res) => {
  try {
    const { q, lat, lon, units = 'metric' } = req.query;
    let url = `https://api.openweathermap.org/data/2.5/weather?appid=${API_KEY}&units=${units}`;

    if (q) url += `&q=${encodeURIComponent(q)}`;
    else if (lat && lon) url += `&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
    else return res.status(400).json({ error: 'Please provide ?q=city or ?lat=...&lon=...' });

    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    console.error(err?.response?.data || err.message || err);
    const status = err?.response?.status || 500;
    res.status(status).json({ error: err?.response?.data || 'Failed to fetch weather' });
  }
});

// Fallback to index.html for SPA-style loading (not strictly necessary here)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
