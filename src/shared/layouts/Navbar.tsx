import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiBell,
  FiChevronDown,
  FiMapPin,
  FiMenu,
  FiUser,
} from "react-icons/fi";
import { openSidebar } from "../../features/dashboard/slices/dashboardSlice";
import { useAppDispatch, useAppSelector } from "../../app/store";
import { useLiveAlerts } from "../../app/providers/socketContext";
import { useSites } from "../../features/sites/hooks/useSites";
import { setSelectedSite } from "../../features/sites/slices/selectedSiteSlice";
import Button from "../components/Button";
import { useDismissOnOutsideClick } from "../hooks/useDismissOnOutsideClick";
import LiveAlertsPanel from "./LiveAlertsPanel";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const alerts = useLiveAlerts();
  const { items: sites, status, error } = useSites();
  const selectedSite = useAppSelector((state) => state.selectedSite.item);
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id;
  const siteAlerts =
    selectedSiteId === undefined
      ? []
      : alerts.filter((alert) => alert.siteId === String(selectedSiteId));
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);
  const closeAlerts = useCallback(() => setIsAlertsOpen(false), []);
  const selectedSiteIndex = selectedSite ? sites.indexOf(selectedSite) : -1;
  const selectedSiteValue =
    selectedSiteIndex >= 0
      ? String(selectedSiteIndex)
      : sites.length > 0
        ? "0"
        : "";

  useEffect(() => {
    if (sites.length > 0 && (!selectedSite || !sites.includes(selectedSite))) {
      dispatch(setSelectedSite(sites[0]));
    }
  }, [dispatch, selectedSite, sites]);

  useDismissOnOutsideClick(notificationRef, isAlertsOpen, closeAlerts);

  return (
    <header className="flex h-14 w-full items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 text-slate-800 sm:px-5">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <Button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => dispatch(openSidebar())}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <FiMenu size={20} />
        </Button>
        <span className="truncate whitespace-nowrap text-xs font-medium sm:text-sm">
          Crowd Solutions
        </span>
        <span className="hidden h-5 border-l border-slate-300 sm:block" />
        <label className="hidden h-8 items-center gap-1.5 rounded border border-slate-200 px-2 text-xs sm:flex">
          <FiMapPin size={14} className="shrink-0" />
          <div className="flex min-w-0 flex-col">
            <select
              aria-label="Select location"
              value={selectedSiteValue}
              onChange={(event) => {
                const site = sites[Number(event.currentTarget.value)];
                if (site) {
                  dispatch(setSelectedSite(site));
                }
              }}
              disabled={status !== "succeeded" || sites.length === 0}
              className="max-w-32 cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-wait"
            >
              {status === "loading" && (
                <option value="">Loading sites...</option>
              )}
              {status === "failed" && (
                <option value="">Sites unavailable</option>
              )}
              {status === "succeeded" && sites.length === 0 && (
                <option value="">No sites available</option>
              )}
              {sites.map((site, index) => (
                <option
                  key={`${site.siteId ?? site.id ?? index}-${index}`}
                  value={String(index)}
                >
                  {site.name}
                </option>
              ))}
            </select>
            {error && (
              <span
                className="max-w-32 truncate text-[10px] text-red-600"
                role="alert"
                title={error}
              >
                Unable to load sites
              </span>
            )}
          </div>
          <FiChevronDown size={13} className="shrink-0" />
        </label>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <Button
          type="button"
          aria-label="Language: English"
          className="flex h-8 items-center gap-1.5 rounded-full border border-slate-200 px-1.5 text-xs text-slate-600"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#40b8b2] text-white">
            En
          </span>
          <FiChevronDown size={12} />
        </Button>
        <div className="relative" ref={notificationRef}>
          <Button
            type="button"
            aria-label="Notifications"
            aria-expanded={isAlertsOpen}
            aria-controls="live-alerts-panel"
            onClick={() => setIsAlertsOpen((open) => !open)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100"
          >
            <FiBell size={18} />
            {siteAlerts.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[9px] font-semibold text-white">
                {siteAlerts.length}
              </span>
            )}
          </Button>
          {isAlertsOpen && (
            <LiveAlertsPanel
              alerts={siteAlerts}
              onClose={() => setIsAlertsOpen(false)}
            />
          )}
        </div>
        <Button
          type="button"
          aria-label="User account"
          className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-slate-500"
        >
          <FiUser size={17} />
        </Button>
      </div>
    </header>
  );
};

export default Navbar;
