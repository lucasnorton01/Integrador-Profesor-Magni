import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { LayoutDashboard, Box, LogOut } from 'lucide-react';

export default function MainLayout() {
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar / Menú */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col">
        <h2 className="text-xl font-black mb-10 tracking-tighter italic">FOOD STORE</h2>
        
        <nav className="flex-1 space-y-2">
          <Link to="/" className="flex items-center p-3 hover:bg-slate-800 rounded-lg">
            <LayoutDashboard className="mr-3 w-5 h-5" /> Dashboard
          </Link>
          <Link to="/insumos" className="flex items-center p-3 hover:bg-slate-800 rounded-lg">
            <Box className="mr-3 w-5 h-5" /> Insumos
          </Link>
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center p-3 text-red-400 hover:bg-red-900/20 rounded-lg"
        >
          <LogOut className="mr-3 w-5 h-5" /> Salir
        </button>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}