import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import LoginPage from '../features/auth/LoginPage';
import InsumosPage from '../features/insumos/InsumosPage';
import { useAuthStore } from '../store/useAuthStore';

// Protector de ruta
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = useAuthStore((state) => state.token);
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      {
        index: true,
        element: <div className="p-6"><h1>Dashboard de Food Store</h1></div>,
      },
      {
        path: 'insumos',
        element: <InsumosPage />,
      },
    ],
  },
]);