import { useEffect, useRef, useState } from 'react'
import {
  FiBell,
  FiChevronDown,
  FiMapPin,
  FiMenu,
  FiX,
  FiUser,
} from 'react-icons/fi'
import { openSidebar } from '../../features/dashboard/slices/dashboardSlice'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { useLiveAlerts } from '../../app/providers/socketContext'
import { useSites } from '../../features/sites/hooks/useSites'
import { setSelectedSite } from '../../features/sites/slices/selectedSiteSlice'

function formatAlertTimestamp(timestamp: number): string {
  const date = new Date(timestamp)
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  }).format(date)
  const timeLabel = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date)

  return `${dateLabel} ${timeLabel}`
}

function getSeverityClass(severity: string): string {
  switch (severity.toLowerCase()) {
    case 'high':
      return 'bg-red-700 text-white'
    case 'medium':
      return 'bg-amber-500 text-white'
    case 'low':
      return 'bg-emerald-500 text-white'
    default:
      return 'bg-slate-500 text-white'
  }
}

const Navbar = () => {
  const dispatch = useAppDispatch()
  const alerts = useLiveAlerts()
  const { items: sites, status, error } = useSites()
  const selectedSite = useAppSelector((state) => state.selectedSite.item)
  const selectedSiteId = selectedSite?.siteId ?? selectedSite?.id
  const siteAlerts =
    selectedSiteId === undefined
      ? []
      : alerts.filter((alert) => alert.siteId === String(selectedSiteId))
  const [isAlertsOpen, setIsAlertsOpen] = useState(false)
  const notificationRef = useRef<HTMLDivElement>(null)
  const selectedSiteIndex = selectedSite ? sites.indexOf(selectedSite) : -1
  const selectedSiteValue =
    selectedSiteIndex >= 0 ? String(selectedSiteIndex) : sites.length > 0 ? '0' : ''

  useEffect(() => {
    if (sites.length > 0 && (!selectedSite || !sites.includes(selectedSite))) {
      dispatch(setSelectedSite(sites[0]))
    }
  }, [dispatch, selectedSite, sites])

  useEffect(() => {
    if (!isAlertsOpen) {
      return
    }

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !notificationRef.current?.contains(event.target)
      ) {
        setIsAlertsOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsAlertsOpen(false)
      }
    }

    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isAlertsOpen])

  return (
    <header className="flex h-14 w-full items-center justify-between gap-3 border-b border-slate-200 bg-white px-3 text-slate-800 sm:px-5">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => dispatch(openSidebar())}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 lg:hidden"
        >
          <FiMenu size={20} />
        </button>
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
                const site = sites[Number(event.currentTarget.value)]
                if (site) {
                  dispatch(setSelectedSite(site))
                }
              }}
              disabled={status !== 'succeeded' || sites.length === 0}
              className="max-w-32 cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-wait"
            >
              {status === 'loading' && <option value="">Loading sites...</option>}
              {status === 'failed' && <option value="">Sites unavailable</option>}
              {status === 'succeeded' && sites.length === 0 && (
                <option value="">No sites available</option>
              )}
              {sites.map((site, index) => (
                <option key={`${site.siteId ?? site.id ?? index}-${index}`} value={String(index)}>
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
        <button
          type="button"
          aria-label="Language: English"
          className="flex h-8 items-center gap-1.5 rounded-full border border-slate-200 px-1.5 text-xs text-slate-600"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#40b8b2] text-white">
            En
          </span>
          <FiChevronDown size={12} />
        </button>
        <div className="relative" ref={notificationRef}>
          <button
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
          </button>
          {isAlertsOpen && (
            <section
              id="live-alerts-panel"
              role="dialog"
              aria-label="Live alerts"
              className="fixed right-0 top-14 z-50 flex max-h-[min(80vh,36rem)] w-72 max-w-[calc(100vw-1rem)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
            >
              <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
                <h2 className="text-sm font-semibold text-slate-900">Alerts</h2>
                <button
                  type="button"
                  aria-label="Close alerts"
                  onClick={() => setIsAlertsOpen(false)}
                  className="flex h-7 w-7 items-center justify-center rounded text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                >
                  <FiX size={16} />
                </button>
              </header>
              <div className="overflow-y-auto p-2">
                {siteAlerts.length === 0 ? (
                  <p className="px-2 py-8 text-center text-xs text-slate-500">
                    No live alerts for this site yet.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {siteAlerts.map((alert) => {
                      const action =
                        alert.direction.toLowerCase() === 'entry'
                          ? 'Entered'
                          : alert.direction.toLowerCase() === 'exit'
                            ? 'Exited'
                            : 'Activity'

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
                      )
                    })}
                  </ul>
                )}
              </div>
            </section>
          )}
        </div>
        <button
          type="button"
          aria-label="User account"
          className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-slate-500"
        >
          <FiUser size={17} />
        </button>
      </div>
    </header>
  )
}

export default Navbar