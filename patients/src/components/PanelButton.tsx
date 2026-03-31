import type { PanelButtonProps } from "../types/types";

export default function PanelButton({
  onClick,
  disabled,
  children,
  variant = "primary",
}: PanelButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:pointer-events-none";

  const variants = {
    primary:
      "w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white disabled:bg-blue-200 dark:bg-blue-600 dark:hover:bg-blue-700 dark:disabled:bg-gray-500",
    ghost:
      "w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white",
    icon: "w-8 h-8 bg-gray-100 hover:bg-gray-200 text-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}