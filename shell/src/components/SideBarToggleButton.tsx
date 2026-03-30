import type { SideBarToggleButtonProps } from "../types/types";

export function SideBarToggleButton({sidebarOpen, toggleSidebar}:SideBarToggleButtonProps) {
  return (
    <button
                    onClick={toggleSidebar}
                    className={`
                        absolute -right-8 top-2 z-40
                        w-8 h-8 flex items-center justify-center
                        bg-white dark:bg-[#0f172a]
                        border border-l-0 border-gray-200 dark:border-gray-800
                        rounded-r-lg
                        text-gray-500 dark:text-gray-400
                        hover:bg-gray-50 dark:hover:bg-gray-800
                        transition-colors
                    `}
                    aria-label="Toggle sidebar"
                >
                    <svg
                        width="16" height="16" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                        className={`transition-transform duration-300 ${sidebarOpen ? '' : 'rotate-180'}`}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
  )
}