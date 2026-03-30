import React, { Suspense } from "react";
import useStore from "./store/useStore";
import AuthProvider from "./providers/AuthProvider";
import ThemeProvider from "./providers/ThemeProvider";


const AuthApp = React.lazy(() => import("auth/App"));
const HomeApp = React.lazy(() => import("home/App"));


function MainLayout() {
  const user = useStore((s) => s.user);
  const loading = useStore((s) => s.loading);

  if (loading) return <div>Loading...</div>;

  return (
    <ThemeProvider>
      <AuthProvider>
        <Suspense fallback={<div>Loading...</div>}>
          {!user ? (
            <AuthApp />
          ) : (
            <HomeApp />
          )}
        </Suspense>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default MainLayout;