import HealthcareLogo from "./HealthcareLogo";
import { type SideBarOpenProps } from "../types/types";

const SideBarHeader: React.FC<SideBarOpenProps> = ({ sidebarOpen }) => {
    return (
        <div className="flex items-center gap-3 px-3 h-13 border-b border-gray-200 dark:border-gray-800 shrink-0">
            <HealthcareLogo />
            {sidebarOpen && (
                <span className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                    HealthCare
                </span>
            )}
        </div>
    )
}

export default SideBarHeader