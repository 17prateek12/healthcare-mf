import useStore from "../store/useStore";
import PageLoader from "../components/PageLoader";
import { Navigate } from "react-router-dom";

export function PublicRoute({ children }: { children: React.ReactNode }) {
  const user    = useStore((s) => s.user);
  const loading = useStore((s) => s.loading);
  if (loading) return <PageLoader />;
  if (user)    return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}