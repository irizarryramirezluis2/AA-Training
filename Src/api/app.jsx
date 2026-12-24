import React from "react";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClientInstance } from "@/lib/query-client";
import { AuthProvider, useAuth } from "@/lib/AuthContext";

import { Toaster } from "@/components/ui/toaster";
import UserNotRegisteredError from "@/components/UserNotRegisteredError";
import ScrollToTop from "@/components/ScrollToTop";
import PageNotFound from "@/lib/PageNotFound";

import ProtectedRoute from "@/components/ProtectedRoute";
import InactivityAutoLogout from "@/InactivictyAutoLogout";

import ThemeAndAuditDashboard from "@/lib/Theme&Audit";
import AdminL4EnterpriseDashboard from "@/AdminL4DashboardEnhanced";

import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import Home from "@/pages/Home";

function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-950">
      <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin" />
    </div>
  );
}

function AuthenticatedApp() {
  const {
    user,
    isAuthenticated,
    isLoadingAuth,
    authError,
    logout,
  } = useAuth();

  const location = useLocation();

  const publicPaths = [
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ];

  const isPublicPath = publicPaths.includes(location.pathname);

  if (isLoadingAuth) {
    return <LoadingScreen />;
  }

  if (
    authError?.type === "user_not_registered" &&
    !isPublicPath
  ) {
    return <UserNotRegisteredError />;
  }

  if (!isAuthenticated && !isPublicPath) {
    return <Navigate to="/login" replace />;
  }

  if (isAuthenticated && isPublicPath) {
    return <Navigate to="/" replace />;
  }

  const protectedRoutes = (
    <ProtectedRoute
      unauthenticatedElement={<Navigate to="/login" replace />}
    />
  );

  return (
    <InactivityAutoLogout
      onLogout={logout}
      timeoutMinutes={15}
    >
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route element={protectedRoutes}>
          <Route path="/" element={<Home />} />

          <Route
            path="/dashboard/theme-audit"
            element={<ThemeAndAuditDashboard currentUser={user} />}
          />

          <Route
            path="/admin/l4-security"
            element={<AdminL4EnterpriseDashboard currentUser={user} />}
          />
        </Route>

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </InactivityAutoLogout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
        </Router>

        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}