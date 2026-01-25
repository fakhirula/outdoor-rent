import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { MainLayout, AdminLayout } from "./layouts";
import { publicRoutes, adminRoutes } from "./routes";
import { getApiBaseUrl } from "./hooks";
import { AuthProvider } from "./hooks/useAuth";
import { ProtectedRoute } from "./components/Admin/ProtectedRoute";
import "./assets/styles/index.css";

function AppShell() {
  const location = useLocation();

  const isDashboard = location.pathname.startsWith("/dashboard");

  // Render admin routes with ProtectedRoute
  if (isDashboard) {
    return (
      <ProtectedRoute>
        <AdminLayout>
          <Routes>
            {adminRoutes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
            <Route path="/admin/*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </AdminLayout>
      </ProtectedRoute>
    );
  }

  // Render public routes with MainLayout
  return (
    <MainLayout showNav={true}>
      <Routes>
        {publicRoutes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Routes>
    </MainLayout>
  );
}

export function App() {
  // Ensure environment config is evaluated once app mounts
  useEffect(() => {
    getApiBaseUrl();
  }, []);

  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}
