import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/core/store/authStore';

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s: any) => s.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
