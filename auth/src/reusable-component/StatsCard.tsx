import { type StatsProp } from "../types/types";

const StatsCard: React.FC<StatsProp> = ({ fig, label }) => {
    return (
        <div className="w-full p-4 bg-white dark:bg-gray-800 rounded-xl shadow flex flex-col justify-center items-center gap-2">
            <div className="text-xl font-semibold text-blue-700 dark:text-emerald-500">
                {fig}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-900 text-center">
                {label}
            </div>
        </div>
    );
};

export default StatsCard;