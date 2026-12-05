import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const REQUIREMENTS_AGENT_TARGET   = 'http://127.0.0.1:8001'
const AUTH_SERVICE_TARGET         = 'http://127.0.0.1:8002'
const CORE_SERVICE_TARGET         = 'http://127.0.0.1:8003'
const NOTIFICATION_SERVICE_TARGET = 'http://127.0.0.1:8004'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    port: 5173,
    proxy: {
      // Auth Service (port 8002)
      '/register': { target: AUTH_SERVICE_TARGET, changeOrigin: true },
      '/login':    { target: AUTH_SERVICE_TARGET, changeOrigin: true },
      '/auth':     { target: AUTH_SERVICE_TARGET, changeOrigin: true },

      // Core Platform Service (port 8003)
      '/projects': { target: CORE_SERVICE_TARGET, changeOrigin: true },
      '/users':    { target: CORE_SERVICE_TARGET, changeOrigin: true },
      '/test/':    { target: CORE_SERVICE_TARGET, changeOrigin: true },

      // Notification Service (port 8004)
      '/notifications': { target: NOTIFICATION_SERVICE_TARGET, changeOrigin: true },

      // Requirements Intelligence Agent (port 8001)
      '/health':               { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
      '/requirements':         { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
      '/refine-reqs':          { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
      '/approve-reqs':         { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
      '/extract-requirements': { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
      '/live-meeting':         { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
      '/meetings':             { target: REQUIREMENTS_AGENT_TARGET, changeOrigin: true },
    },
  },

  // Read VITE_* env vars from repo root .env
  envDir: '../',
})
