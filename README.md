# Crowd Management Software

**Live Demo:** [View the application](https://crowd-management-system-kappa.vercel.app/)

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technologies Used and Use Cases](#technologies-used-and-use-cases)
- [Project Architecture](#project-architecture)
  - [Application Flow](#application-flow)
- [API Data Fetching and Caching](#api-data-fetching-and-caching)
- [Redux Store State](#redux-store-state)
- [Feature Logic](#feature-logic)
  - [Authentication](#authentication)
  - [Dashboard Widgets](#dashboard-widgets)
  - [Overall Occupancy](#overall-occupancy)
  - [Demographics and Charts](#demographics-and-charts)
  - [Crowd Entries Table, Pagination, and Date Selection](#crowd-entries-table-pagination-and-date-selection)
- [Run Locally](#run-locally)
  - [Prerequisites](#prerequisites)
  - [Setup](#setup)
- [Available Commands](#available-commands)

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

## Technologies Used and Use Cases

| Technology | Use case |
| --- | --- |
| React | Builds the reusable, component-based user interface. |
| TypeScript | Adds static types to components, API data, and application state. |
| Vite | Runs the local development server and bundles the app for production. |
| Tailwind CSS | Styles responsive layouts and interface components. |
| Redux Toolkit and React Redux | Manage shared client state, including selected site, date ranges, and dashboard layout. |
| TanStack Query | Fetch and cache analytics and crowd-entry API responses. |
| Axios | Sends REST requests to the backend and applies authentication headers. |
| Socket.IO Client | Receives live occupancy updates and entry/exit alerts. |
| Chart.js and react-chartjs-2 | Render occupancy and demographic charts. |
| React Router | Handles page navigation and protected routes. |
| React Hook Form, Zod, and `@hookform/resolvers` | Manage and validate login form input. |
| React Day Picker | Provides date and date-range selection for dashboard analytics and visitor records. |
| React Icons | Supplies icons used throughout the interface. |
| Sonner | Displays toast notifications. |
| ESLint | Checks the codebase for lint and code-quality issues. |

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

## Feature Logic

### Authentication

- The login form validates input with React Hook Form and Zod, then sends credentials to `POST /auth/login`.
- The returned access token is kept in memory and added as a Bearer token to REST requests by the shared Axios client.
- Protected routes check whether a token is present and redirect unauthenticated users to `/login`. A `401` or `403` response clears the token and redirects to login.
- Logging out clears the in-memory token.

### Dashboard Widgets

- The dashboard date is stored in Redux and defaults to today. Choosing a date updates the shared selection used by the dashboard data hooks.
- Footfall and average dwell time are queried for the selected date and the preceding day. Utility functions prepare the displayed values, loading/error messages, percentage changes, and trend indicators.
- Live Occupancy is updated through Socket.IO for the selected site. Its comparison percentage uses the corresponding occupancy from the previous day.

### Overall Occupancy

- The occupancy hook fetches hourly analytics for the selected site and date, using the site timezone to determine the day's range.
- The chart maps hourly buckets to a 24-hour timeline, from `00:00` through `23:00`.
- When the selected date is today, a chart plugin marks the current time and displays the vertical `LIVE` tag. The marker is omitted for historical dates.

### Demographics and Charts

- Demographic analytics are requested for the selected site and date, with the site's timezone used for the date range.
- Male and female bucket totals are converted to percentages for the doughnut chart, which displays the total in its center.
- The Demographics Analysis line chart plots hourly male and female counts from the API response. Chart options and the doughnut center-text plugin are kept in dashboard utilities, separate from the rendering components.

### Crowd Entries Table, Pagination, and Date Selection

- The date-range picker stores its start and end dates in Redux. It defaults to today, and the selected range is sent as the start and end of those local calendar days.
- Crowd entries load only when a site and valid date range are selected. TanStack Query fetches `POST /analytics/entry-exit` with the site ID, date range, page size, and current page number.
- The query key includes the site, date range, page size, and page number, so each page and filter selection is cached separately.
- The table shows 10 records per page and uses the API's total-page count to render pagination. Changing the site or date range returns pagination to page 1.
- Each row displays the visitor's name, gender, entry and exit times, and formatted dwell time. Loading, error, and empty results have separate table states.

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
