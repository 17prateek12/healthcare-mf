import type { PanelInputProps } from "../types/types";

export default function PanelInput({
    label,
    type = "text",
    value,
    placeholder,
    onChange,
    error,
    min,
    max,
}: PanelInputProps) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                {label}
            </label>
            <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                min={min}
                max={max}
                className={`w-full px-3 py-2 text-sm border rounded-lg bg-white dark:bg-gray-800
          text-gray-900 dark:text-white
          placeholder-gray-400 dark:placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500
          transition-colors
          ${error
                        ? "border-red-400 dark:border-red-500"
                        : "border-gray-200 dark:border-gray-600"
                    }`}
            />
            {error && (
                <p className="text-xs text-red-500 dark:text-red-400">{error}</p>
            )}
        </div>
    );
}