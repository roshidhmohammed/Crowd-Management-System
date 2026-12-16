
import { NavLink, useNavigate } from 'react-router-dom'
import { FiGrid, FiUsers, FiPower, FiMenu, FiX } from 'react-icons/fi'
import { closeSidebar, toggleSidebarCollapsed } from '../../features/dashboard/slices/dashboardSlice'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { clearAccessToken } from '../../features/auth/services/authToken'

const menuItems = [
  { label: 'Overview', to: '/', icon: FiGrid },
  { label: 'Crowd Entries', to: '/crowd-entries', icon: FiUsers },
]

const SideNavbar = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { sidebarOpen: open, sidebarCollapsed: collapsed } = useAppSelector(
    (state) => state.dashboard,
  )

  const handleLogout = () => {
    clearAccessToken()
    dispatch(closeSidebar())
    navigate('/login', { replace: true })
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-64 shrink-0 flex-col bg-cover bg-center bg-no-repeat text-white shadow-xl transition-all duration-300 lg:sticky lg:top-0 lg:z-auto lg:translate-x-0 lg:shadow-none ${
        open ? 'translate-x-0' : '-translate-x-full'
      } ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}
      style={{
        backgroundImage: "url('/backgroundImages/sidebar.png')",
      }}
    >
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4 lg:px-6">
        <img
          src="/logos/Kloudspot_Horizontal-Black 1.png"
          alt="Kloudspot"
          className={`h-10 w-auto object-contain brightness-0 invert ${collapsed ? 'lg:hidden' : ''}`}
        />
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => dispatch(closeSidebar())}
          className="flex h-10 w-10 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
        >
          <FiX size={22} />
        </button>
        <button
          type="button"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => dispatch(toggleSidebarCollapsed())}
          className="hidden h-10 w-10 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:flex"
        >
          <FiMenu size={22} />
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-2 px-4 py-6">
        {menuItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={() => dispatch(closeSidebar())}
            className={({ isActive }) =>
              `flex h-12 items-center gap-3 rounded-md px-4 text-sm transition-colors ${
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon size={20} />
            <span className={collapsed ? 'lg:hidden' : ''}>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="flex h-16 items-center gap-3 px-8 text-sm text-white/90 hover:text-white"
      >
        <FiPower size={20} />
        <span className={collapsed ? 'lg:hidden' : ''}>Logout</span>
      </button>
    </aside>
  )
}

export default SideNavbar