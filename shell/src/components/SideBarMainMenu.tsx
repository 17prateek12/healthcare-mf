import { NavLink } from 'react-router-dom';
import type { SideBarMainMenuProps } from '../types/types';


const SideBarMainMenu: React.FC<SideBarMainMenuProps> = ({sidebarOpen, NAV_ITEMS, handleNavClick}) => {
  return (
    <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
                        {NAV_ITEMS.map(({ label, path, icon }) => (
                            <NavLink
                                key={path}
                                to={path}
                                onClick={handleNavClick}
                                className={({ isActive }) => `
                                    flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors w-full
                                    ${isActive
                                        ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 font-medium'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                                    }
                                `}
                            >
                                <span className="shrink-0">{icon}</span>
                                {sidebarOpen && (
                                    <span className="whitespace-nowrap">{label}</span>
                                )}
                            </NavLink>
                        ))}
                    </nav>
  )
}

export default SideBarMainMenu