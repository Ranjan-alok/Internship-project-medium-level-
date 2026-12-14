// Runtime settings are injected by Vite from .env files.
export const config = Object.freeze({
  apiBaseUrl: import.meta.env?.VITE_API_BASE_URL || 'https://rickandmortyapi.com/api/character',
  appName: import.meta.env?.VITE_APP_NAME || 'Library Management System',
  requestTimeoutMs: Number(import.meta.env?.VITE_REQUEST_TIMEOUT_MS || 10000),
  maxSearchLength: Number(import.meta.env?.VITE_MAX_SEARCH_LENGTH || 100)
});
