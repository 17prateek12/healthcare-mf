import useStore from "../store/useStore";

export default function ThemeToggle() {
    const theme = useStore((s) => s.theme);
    const toggleTheme = useStore((s) => s.toggleTheme);

    return (
        <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 mx-4"
        >
            {theme === "light" ? "🌙" : "☀️"}
        </button>
    );
}