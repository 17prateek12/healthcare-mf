import AuthProvider from "./providers/AuthProvider";
import ThemeProvider from "./providers/ThemeProvider";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./components/AppRoutes";
import useStore from "./store/useStore";
import { useEffect } from "react";

function App() {
    const hydrate = useStore((s) => s.hydrateNotifications);

    useEffect(() => {
      hydrate();
    }, [hydrate]);
    return (
      <AuthProvider>
        <BrowserRouter>
          <ThemeProvider>
            <AppRoutes />
          </ThemeProvider>
        </BrowserRouter>
      </AuthProvider>
    );
  }

export default App;