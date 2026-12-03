# Business Inventory System

A React and TypeScript frontend for viewing inventory, product stock and sales performance. It connects to a separately hosted API; the backend source code is not included in this repository.

## Current features

- Inventory dashboard with stock and order summaries
- Product list with search and low-stock indicators
- Sales dashboard with revenue metrics and recent invoices
- Frontend-only demo login
- Sample data fallback when API requests fail

The current UI is a demo. Login is checked in the browser and is not real authentication. The Add Product, Open Sales and report/filter controls are visual placeholders and do not currently perform actions. A customer page component exists but is not connected to the app routes.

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

Set `VITE_API_BASE_URL` in `frontend/.env` to the base URL of the API service. The frontend currently requests:

| Method | Endpoint | Used by |
| --- | --- | --- |
| GET | `/api/dashboard` | Inventory dashboard |
| GET | `/api/products` | Product list |
| GET | `/api/sales-dashboard` | Sales dashboard |

These views fall back to sample data if the API is unavailable. The current frontend does not send a sale or create/update products.

## Project structure

```text
frontend/
├── src/
│   ├── api/       # Axios client and API calls
│   ├── mock/      # Sample inventory data
│   └── pages/     # Login, dashboard, products, sales and an unrouted customers page
├── index.html
└── package.json
```
