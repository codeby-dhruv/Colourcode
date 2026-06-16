# ColorPredict — Premium Color Prediction Platform

Production-grade mobile-first gaming platform frontend with mock data mode.

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (neon purple fintech theme)
- React Router v6
- Zustand (auth, game UI state)
- TanStack Query (data fetching)
- Axios + Socket.io client (backend-ready)
- React Hook Form + Zod (validation)
- Framer Motion (animations)
- Recharts (admin charts)

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Demo Credentials

| Role  | Login                    | Password  |
|-------|--------------------------|-----------|
| User  | 9876543210               | user123   |
| Admin | admin@colorpredict.app   | admin123  |

OTP (registration): `123456`

## Environment

Copy `.env.example` to `.env`:

```
VITE_APP_MODE=mock
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

Set `VITE_APP_MODE=api` to switch from mock to real backend (no component changes needed).

## Architecture

All data flows through `services/` → feature services → TanStack Query hooks.

- `src/services/mockDatabase.ts` — in-memory mock store
- `src/services/mockApi.ts` — mock CRUD + game engine
- `src/services/apiClient.ts` — axios client for production API
- `src/features/*/services/` — swap-ready service layer

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run preview` — preview production build
