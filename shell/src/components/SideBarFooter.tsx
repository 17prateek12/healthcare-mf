import ThemeToggle from "./ThemeToggle"
import LogoutButton from "./LogoutButton"
import { type SideBarFooterProps } from "../types/types"

const SideBarFooter: React.FC<SideBarFooterProps> = ({sidebarOpen, user}) => {
  return (
    <div className="shrink-0 p-2 border-t border-gray-200 dark:border-gray-800 space-y-1">
                        {sidebarOpen && user && (
                            <div className="flex items-center gap-2 px-2 py-1.5">
                                <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                                    {user.email?.[0]?.toUpperCase() ?? 'U'}
                                </div>
                                <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {user.email}
                                </span>
                            </div>
                        )}
                        <div className={`flex items-center ${sidebarOpen ? 'justify-between px-1' : 'justify-center'}`}>
                            <ThemeToggle />
                            {sidebarOpen && <LogoutButton />}
                        </div>
                    </div>
  )
}

export default SideBarFooter