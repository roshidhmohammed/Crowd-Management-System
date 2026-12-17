# Crowd Management Software

## Project Overview

A real-time crowd monitoring and analytics platform designed to help organizations manage visitor flow, monitor venue occupancy, and make data-driven operational decisions. The system provides a unified dashboard to visualize live occupancy, daily footfall, average dwell time, demographic insights, and historical crowd trends.

Built with a responsive and intuitive interface, the platform integrates backend REST APIs and Socket.IO to deliver real-time occupancy updates and instant entry/exit alerts. It also features a paginated visitor records table, enabling stakeholders to inspect individual entry and exit activities, track dwell times, and monitor visitors currently inside the venue.

## Key Features

- **Secure Authentication:** Dedicated login experience with protected routes.
- **Live Occupancy Monitoring:** Real-time occupancy updates using Socket.IO.
- **Analytics Dashboard:** Today's footfall, average dwell time, and occupancy insights.
- **Interactive Visualizations:** Occupancy and demographic trends over time.
- **Real-Time Alerts:** Instant notifications for visitor entry and exit events.
- **Visitor Tracking:** Detailed entry/exit records with gender and dwell time.
- **Responsive UI:** Optimized experience across desktop screen sizes.

## Project Architecture

The frontend is a feature-oriented React application. Shared infrastructure lives under `src/`, `src/shared/`, `src/pages/`, `src/routes/`, and `lib/`, while business features are organized under `features/`.

```text
src/
├── app/
│   ├── providers/       # Redux, React Tanstack Query, toast, and Socket.IO providers
│   └── store.ts         # Redux store and typed hooks
├── features/
│   ├── auth/            # Login UI, validation, and token handling
│   ├── crowdEntries/    # Visitor records, date filtering, and API access
│   ├── dashboard/       # Dashboard widgets, charts, hooks, and analytics API
│   └── sites/           # Site data, selection state, and API access
├── lib/                 # Shared Axios and query-client configuration
├── pages/               # Route-level page components
├── routes/              # Route definitions and protected-route handling
└── shared/              # Reusable layouts, types, constants, and utilities
```

### Application flow

- `main.tsx` initializes the app and wraps it with the router, Redux, toast, and React Query providers.
- `App.tsx` renders `AppRouter`, which maps routes to pages and protects authenticated routes.
- Feature pages compose their feature components. Feature hooks manage data loading and state; service modules call the backend APIs; slices hold shared Redux state.
- Axios uses `VITE_API_BACKEND_URL` for REST requests. The dashboard layout starts the Socket.IO provider, which supplies live occupancy and alert events to dashboard components.

## API Data Fetching and Caching

The application uses **TanStack Query** (`@tanstack/react-query`) to fetch and cache REST API data. Feature hooks call the query client with query keys that include the relevant site and date range, so data for different selections is cached separately and can be reused when revisiting a selection.

The shared query client is configured with a **30-second stale time** and **one retry** for failed queries. For example, dashboard hooks use query keys for occupancy, demographics, footfall, and dwell analytics; the crowd entries hook keys its results by site and date range.

REST requests are made through the shared Axios client in `src/lib/axios.ts`, which applies the configured backend URL and authentication token. Feature service modules define the API endpoint calls, while feature hooks control query keys, request parameters, and when data should load.

The following API endpoints are fetched through TanStack Query:

| Endpoint | Usage |
| --- | --- |
| `POST /analytics/occupancy` | Overall occupancy for the selected date and comparison occupancy used by Live Occupancy. |
| `POST /analytics/demographics` | Demographic totals and hourly male/female data for the selected site and date. |
| `POST /analytics/footfall` | Footfall for the selected date and the previous-day comparison. |
| `POST /analytics/dwell` | Average dwell time for the selected date and the previous-day comparison. |
| `POST /analytics/entry-exit` | Visitor entry/exit records for the selected site and date range. |

Live occupancy and alert events are delivered separately through **Socket.IO** rather than TanStack Query, so those updates can be pushed to the dashboard in real time.

## Redux Store State

The Redux store is configured in `src/app/store.ts`. It holds shared UI and selection state used across pages:

| State key | Fields | Purpose |
| --- | --- | --- |
| `dashboard` | `sidebarOpen`, `sidebarCollapsed` | Controls the dashboard sidebar's visibility and collapsed state. |
| `sites` | `items`, `status`, `error` | Stores the available sites and the loading/error status while sites are fetched. |
| `selectedSite` | `item` | Stores the currently selected site. |
| `dateRange` | `fromDate`, `toDate` | Stores the start and end dates selected for visitor entry/exit records. |
| `dashboardDate` | `selectedDate` | Stores the date selected for dashboard analytics. |

Remote API results are cached by TanStack Query; Redux is used for shared application selections and UI state rather than duplicating that query cache.

## Run Locally

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A running Crowd Management backend that provides the REST API and Socket.IO service

### Setup

1. Clone the repository and open the frontend project directory:

   ```sh
   cd crowd-management-system-frontend
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

3. Create a `.env` file in the project root and configure the backend URL:

   ```env
   VITE_API_BACKEND_URL=http://localhost:8000/api
   ```

   Replace `BACKEND_URL` with the url where your backend is running. The URL should include `/api`. The frontend uses this setting for both REST API requests and the Socket.IO connection.

4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite in your browser. Sign in with an account configured in the backend.

## Available Commands

```sh
npm run dev      # Start the Vite development server
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```
