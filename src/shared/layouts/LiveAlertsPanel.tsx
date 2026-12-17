import { FiMapPin, FiX } from "react-icons/fi";
import type { LiveAlertsPanelProps } from "../types";
import Button from "../components/Button";
import { formatAlertTimestamp } from "../utils/formatAlertTimestamp";
import { getSeverityClass } from "../utils/getSeverityClass";

const LiveAlertsPanel = ({ alerts, onClose }: LiveAlertsPanelProps) => (
  <section
    id="live-alerts-panel"
    role="dialog"
    aria-label="Live alerts"
    className="fixed right-0 top-14 z-50 flex max-h-[min(80vh,36rem)] w-72 max-w-[calc(100vw-1rem)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
  >
    <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
      <h2 className="text-sm font-semibold text-slate-900">Alerts</h2>
      <Button
        type="button"
        aria-label="Close alerts"
        onClick={onClose}
        className="flex h-7 w-7 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800"
      >
        <FiX size={16} />
      </Button>
    </header>
    <div className="overflow-y-auto p-2">
      {alerts.length === 0 ? (
        <p className="px-2 py-8 text-center text-xs text-slate-500">
          No live alerts for this site yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {alerts.map((alert) => {
            const action =
              alert.direction.toLowerCase() === "entry"
                ? "Entered"
                : alert.direction.toLowerCase() === "exit"
                  ? "Exited"
                  : "Activity";

            return (
              <li
                key={alert.eventId}
                className="rounded-xl border border-slate-200 px-2.5 py-2 transition-colors hover:border-teal-400 hover:bg-teal-50"
              >
                <time
                  dateTime={new Date(alert.ts).toISOString()}
                  className="block text-[10px] text-slate-500"
                >
                  {formatAlertTimestamp(alert.ts)}
                </time>
                <p className="mt-1 truncate text-xs font-medium text-slate-900">
                  {alert.personName} {action}
                </p>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span
                    className="min-w-0 truncate text-[10px] text-slate-600"
                    title={alert.zoneName}
                  >
                    <FiMapPin
                      aria-hidden="true"
                      className="mr-1 inline-block"
                      size={11}
                    />
                    {alert.zoneName}
                  </span>
                  <span
                    className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-semibold capitalize ${getSeverityClass(alert.severity)}`}
                  >
                    {alert.severity}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  </section>
);

export default LiveAlertsPanel;
