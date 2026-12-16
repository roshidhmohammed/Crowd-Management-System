import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { getApiErrorMessage } from '../../../lib/axios'
import {
  formatDwellTime,
  formatTime,
} from '../../../shared/utils/convertDateIntoTime'
import { useCrowdEntries } from '../hooks/useCrowdEntries'

const pageSize = 10

const avatarColors = [
  'bg-rose-100 text-rose-700',
  'bg-sky-100 text-sky-700',
  'bg-violet-100 text-violet-700',
  'bg-amber-100 text-amber-700',
  'bg-emerald-100 text-emerald-700',
]

type PageItem = number | 'ellipsis'

function getPageItems(currentPage: number, pageCount: number): PageItem[] {
  if (pageCount <= 4) {
    return Array.from({ length: pageCount }, (_, index) => index + 1)
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 'ellipsis', pageCount]
  }

  if (currentPage >= pageCount - 2) {
    return [1, 'ellipsis', pageCount - 2, pageCount - 1, pageCount]
  }

  return [
    1,
    'ellipsis',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis',
    pageCount,
  ]
}

const CrowdTable = () => {
  const {
    query: crowdEntriesQuery,
    entries,
    pageCount,
    currentPage,
    setCurrentPage,
    canFetch,
  } = useCrowdEntries(pageSize)
  const pageItems = getPageItems(currentPage, pageCount)

  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left text-xs">
          <thead className="bg-[#e9e9e9] text-slate-800">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Name</th>
              <th scope="col" className="px-4 py-3 font-semibold">Sex</th>
              <th scope="col" className="px-4 py-3 font-semibold">Entry</th>
              <th scope="col" className="px-4 py-3 font-semibold">Exit</th>
              <th scope="col" className="px-4 py-3 font-semibold">Dwell Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-500">
            {!canFetch ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center">
                  Select a site and date range to view crowd entries.
                </td>
              </tr>
            ) : crowdEntriesQuery.isLoading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center">
                  Loading crowd entries...
                </td>
              </tr>
            ) : crowdEntriesQuery.isError ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-red-600" role="alert">
                  {getApiErrorMessage(
                    crowdEntriesQuery.error,
                    'Unable to load crowd entries.',
                  )}
                </td>
              </tr>
            ) : entries.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center">
                  No crowd entries found for this date range.
                </td>
              </tr>
            ) : (
              entries.map((entry, index) => {
                const initials = entry.personName
                  .split(' ')
                  .map((part) => part[0])
                  .join('')

                return (
                  <tr key={entry.id} className="h-10 hover:bg-slate-50">
                    <td className="whitespace-nowrap px-4 py-2">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-semibold ${avatarColors[index % avatarColors.length]}`}
                        >
                          {initials}
                        </span>
                        <span>{entry.personName}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-2">{entry.gender}</td>
                    <td className="whitespace-nowrap px-4 py-2">
                      {formatTime(entry.entryUtc)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2">
                      {formatTime(entry.exitUtc)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2">
                      {formatDwellTime(entry.dwellMinutes)}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <nav
        aria-label="Crowd entries pagination"
        className="flex items-center justify-center gap-1 border-t border-slate-100 bg-slate-50 px-3 py-2"
      >
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          className="flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronLeft size={14} />
        </button>
        {pageItems.map((item, index) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded border border-slate-400 text-xs text-slate-700"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`Page ${item}`}
              aria-current={currentPage === item ? 'page' : undefined}
              onClick={() => setCurrentPage(item)}
              className={`relative h-7 min-w-7 rounded px-2 text-xs ${
                currentPage === item
                  ? 'font-medium text-slate-900 after:absolute after:bottom-0 after:left-1 after:right-1 after:h-0.5 after:bg-[#20a3a1]'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage >= pageCount || crowdEntriesQuery.isFetching}
          onClick={() => setCurrentPage(Math.min(pageCount, currentPage + 1))}
          className="flex h-7 w-7 items-center justify-center rounded text-slate-600 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronRight size={14} />
        </button>
      </nav>
    </div>
  )
}

export default CrowdTable
