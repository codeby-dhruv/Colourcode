export const config = {
  mode: import.meta.env.VITE_APP_MODE ?? 'mock',
  appVersion: import.meta.env.VITE_APP_VERSION ?? '1.0.0',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api',
  socketUrl: import.meta.env.VITE_SOCKET_URL ?? 'http://localhost:3000',
} as const;

export const isMockMode = config.mode === 'mock';
