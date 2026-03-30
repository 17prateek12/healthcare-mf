import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from 'react-router-dom';
import PageLoader from "./PageLoader";
import { PublicRoute } from "../service/PublicRoute";
import { ProtectedRoute } from "../service/ProtectedRoute";
import Layout from "./Layout";

const LoginPage     = lazy(() => import('auth/App'));
const HomePage      = lazy(() => import('home/App'));
const PatientsPage  = lazy(() => import('patients/App'));
const AnalyticsPage = lazy(() => import('analytics/App'));

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>

        <Route path="/login" element={
          <PublicRoute><LoginPage /></PublicRoute>
        } />

        <Route path="/" element={
          <ProtectedRoute><Layout /></ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"  element={<HomePage />} />
          <Route path="patients"   element={<PatientsPage />} />
          <Route path="analytics"  element={<AnalyticsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </Suspense>
  );
}