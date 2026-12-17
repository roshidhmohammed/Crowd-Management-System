import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "../features/auth/services/authToken";

const UserProtectedRoute = () => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default UserProtectedRoute;
