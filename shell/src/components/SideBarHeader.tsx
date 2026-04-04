import HealthcareLogo from "./HealthcareLogo";
import { type SideBarOpenProps } from "../types/types";
import NotificationBell from "./NotificationBell";


const SideBarHeader: React.FC<SideBarOpenProps> = ({ sidebarOpen }) => {

    return (
        <div
            style={{ 
                borderColor: 'var(--sidebar-border)',
                padding:'0.5rem 1rem',
             }}
            className="flex items-center gap-3 h-14 border-b shrink-0"
        >
            <div className="shrink-0">
                <HealthcareLogo />
            </div>
            {sidebarOpen && (
                <span className="flex-1 text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap overflow-hidden">
                    HealthCare
                </span>
            )}

            <div className="ml-auto shrink-0">
                <NotificationBell />
            </div>
        </div>
    )
}

export default SideBarHeader