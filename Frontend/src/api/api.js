import axios from "axios";

// In development, use relative URLs so requests go cleanly through Vite's proxy.
// In production builds, fall back to the configured service URLs.
export const API_BASE_URL = import.meta.env.DEV
  ? ""
  : (
      import.meta.env.VITE_REQUIREMENTS_AGENT_URL ||
      import.meta.env.VITE_AGENT1_URL ||
      ""
    ).replace(/\/+$/, "");

export const AUTH_API_BASE_URL = import.meta.env.DEV
  ? ""
  : (import.meta.env.VITE_AUTH_SERVICE_URL || "").replace(/\/+$/, "");

export const CORE_API_BASE_URL = import.meta.env.DEV
  ? ""
  : (import.meta.env.VITE_CORE_SERVICE_URL || "").replace(/\/+$/, "");

export const NOTIFICATION_API_BASE_URL = import.meta.env.DEV
  ? ""
  : (import.meta.env.VITE_NOTIFICATION_SERVICE_URL || "").replace(/\/+$/, "");

function attachAuthToken(config) {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}

// Requirements Intelligence Agent client (port 8001)
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
api.interceptors.request.use(attachAuthToken);

// Auth Service client (port 8002)
export const authApi = axios.create({
  baseURL: AUTH_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
authApi.interceptors.request.use(attachAuthToken);

// Core Platform Service client (port 8003: projects, users, LiveKit)
export const coreApi = axios.create({
  baseURL: CORE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
coreApi.interceptors.request.use(attachAuthToken);

// Notification Service client (port 8004: notifications & SSE)
export const notificationApi = axios.create({
  baseURL: NOTIFICATION_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
notificationApi.interceptors.request.use(attachAuthToken);

export default api;
