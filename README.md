# Business Inventory System

A React and TypeScript frontend for managing products, customers, sales and inventory summaries. The interface connects to a separately hosted API; the backend source code is not included in this repository.

## Features

- Dashboard with product, low-stock and revenue summaries
- Product list with category, price and stock information
- Sales form with product selection and automatic total calculation
- Customer page
- Login screen and route-based navigation
- Mock inventory data for selected views when the API is unavailable

## Tech stack

- React 18
- TypeScript
- Vite
- React Router
- Axios
- CSS

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/kadaridhaman22/Business-Inventory-System.git
cd Business-Inventory-System/frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## API configuration

Set `VITE_API_BASE_URL` in `frontend/.env` to the base URL of the backend service. The frontend currently calls these endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/products` | Load products |
| GET | `/api/dashboard/summary` | Load dashboard totals |
| POST | `/api/sales` | Create a sale |

The API service is deployed separately, so confirm that its URL is active before using live data.

## Project structure

```text
frontend/
├── src/
│   ├── api/       # Axios client and API calls
│   ├── components/
│   ├── mock/      # Fallback sample data
│   └── pages/     # Login, dashboard, products and sales
├── index.html
└── package.json
```
