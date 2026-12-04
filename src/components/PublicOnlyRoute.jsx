import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PublicOnlyRoute() {
  const { session, loading } = useAuth();
  if (loading) return <div className="route-loading">Restoring your session…</div>;
  return session ? <Navigate to="/overview" replace /> : <Outlet />;
}
