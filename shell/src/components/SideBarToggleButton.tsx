import type { SideBarToggleButtonProps } from "../types/types";

export function SideBarToggleButton({ sidebarOpen, toggleSidebar }: SideBarToggleButtonProps) {
  return (
    <button
      onClick={toggleSidebar}
      style={{
        backgroundColor: 'var(--sidebar-bg)',
        borderColor: 'var(--sidebar-border)',
      }}
      className={`
        absolute top-2 z-40 md:-right-6 -right-8  
        w-8 h-8 flex items-center justify-center
        border border-l-0
        rounded-r-lg rounded-full
        text-gray-500 dark:text-gray-400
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