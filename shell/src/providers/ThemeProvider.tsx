import { useEffect } from "react";
import useStore from "../store/useStore";

export default function ThemeProvider({ children }: any) {
  const theme = useStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return children;
}