# ReqIntel Frontend

React + Vite frontend for **ReqIntel** (AI Requirements Intelligence Platform).

## Run locally

```bash
cd Frontend
npm install
npm run dev
```

In development, [vite.config.js](./vite.config.js) proxies API traffic to:
- `auth-service` (`http://127.0.0.1:8002`)
- `core-service` (`http://127.0.0.1:8003`)
- `notification-service` (`http://127.0.0.1:8004`)
- `requirements-agent` (`http://127.0.0.1:8001`)
