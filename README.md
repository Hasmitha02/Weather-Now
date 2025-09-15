# Weather Now

Minimal fullstack weather app — Node.js + Express backend that proxies requests to OpenWeatherMap, and a static HTML/CSS/JS frontend.

## Setup

1. Clone this repo.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add your OpenWeatherMap API key under `OPENWEATHER_API_KEY`.
4. Start the app:

```bash
npm run dev   # if you want nodemon auto-restart (install dev deps)
# or
npm start
```

5. Open `http://localhost:3000`.

## How it works
- Frontend calls `/api/weather?q=City` on the same host.
- Server (server.js) forwards the request to OpenWeatherMap using your API key and returns the JSON to the browser.

## Notes for GitHub
- Do not push your `.env` or API keys. `.gitignore` already excludes `.env`.
- Edit `package.json` author/name fields before publishing.

## License
MIT
