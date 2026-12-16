import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import DashboardLayout from "../features/dashboard/layouts/DashboardLayout";
import CrowdEntriesPage from "../pages/CrowdEntriesPage";
import UserProtectedRoute from "./UserProtectedRoute";

const AppRouter = () => {
  return (
    <Suspense
      fallback={
        <div className="px-4 py-8 text-center text-slate-600">Loading...</div>
      }
    >
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<UserProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="/crowd-entries" element={<CrowdEntriesPage />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
