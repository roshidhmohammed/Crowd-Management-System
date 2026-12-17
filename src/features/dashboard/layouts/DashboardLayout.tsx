import { Outlet } from "react-router-dom";
import { closeSidebar } from "../slices/dashboardSlice";
import { useAppDispatch, useAppSelector } from "../../../app/store";
import { SocketProvider } from "../../../app/providers/SocketProvider";
import Navbar from "../../../shared/layouts/Navbar";
import SideNavbar from "../../../shared/layouts/SideNavbar";
import Button from "../../../shared/components/Button";

const DashboardLayout = () => {
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.dashboard.sidebarOpen);

  return (
    <SocketProvider>
      <div className="flex min-h-screen bg-slate-100">
        {sidebarOpen && (
          <Button
            type="button"
            aria-label="Close menu"
            onClick={() => dispatch(closeSidebar())}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}
        <SideNavbar />
        <main className="min-w-0 flex-1">
          <Navbar />
          <Outlet />
        </main>
      </div>
    </SocketProvider>
  );
};

export default DashboardLayout;
