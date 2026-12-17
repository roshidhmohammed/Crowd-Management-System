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

3. Create a `.env.local` file in the project root and configure the backend URL:

   ```env
   VITE_API_BACKEND_URL=http://localhost:3000
   ```

   Replace `3000` with the port where your backend is running. The URL can include `/api` if your backend uses that base path. The frontend uses this setting for both REST API requests and the Socket.IO connection.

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
