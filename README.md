# Voice Seva — Voice-first electricity bill assistant

Voice Seva is a hackathon-ready prototype that helps people check a sample electricity bill through speech or text. It is designed around Telugu, Hindi and Indian English users, with a clear visual fallback when browser speech recognition is unavailable.

## Features

- Language selector: English, Telugu and Hindi.
- Browser speech recognition where supported (Chrome/Edge recommended).
- Spoken responses using the browser's speech synthesis.
- Text input and direct consumer-number input as accessible fallbacks.
- Sample bill lookup through an Express API.
- Payment confirmation and simulated payment receipt.
- No paid API keys, database, or `.env` file required.
- Docker Compose setup; frontend is available on port `3000`.

## Important demo limitations

This is a prototype, not a real electricity-provider integration or payment service.

- Use only the three sample consumer numbers shown in the app:
  - `123456789`
  - `987654321`
  - `246801357`
- Payment is simulated. No UPI transaction or real money transfer occurs.
- Browser speech recognition depends on browser support, microphone permission, internet access and available language models. Chrome or Edge generally provide the best experience.
- Telugu/Hindi speech recognition availability varies by browser and device. If voice input is unavailable or misunderstood, use the text or number field.
- Do not enter real consumer account information or payment details.

## Run with Docker (recommended)

Requirements: Docker Desktop or Docker Engine with the Compose plugin.

From the repository root, run:

```bash
docker compose up --build
```

Open:

- App: http://localhost:3000
- API health check: http://localhost:5000/api/health

Stop the app with `Ctrl+C`, then optionally run:

```bash
docker compose down
```

## Run locally without Docker

Terminal 1 — backend:

```bash
cd backend
npm install
npm start
```

Terminal 2 — frontend:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. Vite proxies `/api` requests to `http://localhost:5000`.

## Environment variables

The app starts without a `.env` file. `.env.example` documents optional backend settings:

- `PORT` — backend port (default `5000`)
- `FRONTEND_ORIGIN` — allowed frontend origin (default `http://localhost:3000`)

Do not commit secrets. There are no required API keys in this project.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/sample-bills` | List demo bill examples |
| GET | `/api/bills/:consumerNumber` | Fetch a sample bill |
| POST | `/api/payments` | Create a simulated payment (requires `confirmed: true`) |
| GET | `/api/transactions/:reference` | Look up a simulated receipt |

Example payment request:

```json
{
  "consumerNumber": "123456789",
  "confirmed": true
}
```

## GitHub: publish as a public repository

1. Sign in to GitHub and choose **New repository**.
2. Name it `voice-seva`.
3. Select **Public**. Do not initialize with another README if you are uploading this folder as-is.
4. In a terminal opened inside this project folder, run:

```bash
git init
git add .
git commit -m "Build Voice Seva prototype"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/voice-seva.git
git push -u origin main
```

5. Replace `YOUR-USERNAME` with your GitHub username.
6. Open the repository page and confirm that the files are visible and the repository is Public.
7. Copy the repository URL for your submission.

If Git asks you to authenticate, use GitHub's browser sign-in flow or a GitHub Personal Access Token; never place a token in the repository or source files.

## Suggested evaluator smoke test

1. Run `docker compose up --build`.
2. Visit `http://localhost:3000` and confirm the Voice Seva main screen appears.
3. Select English, Telugu or Hindi.
4. Enter `123456789` or click one of the sample-number buttons.
5. Confirm the bill details and amount `₹850` appear.
6. Click **Pay now (demo)**, tick the consent checkbox, then confirm.
7. Confirm that a success receipt and transaction reference appear.
8. Refresh the app and repeat with another sample number.

## Project structure

```text
voice-seva/
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── backend/
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Build notes

The app uses a React single-page interface and an Express JSON API. The API stores a small in-memory set of demo bills and simulated transactions. Restarting the backend resets transaction history. Browser speech recognition is used when available; all core bill lookup and simulated payment flows remain usable with typing.
