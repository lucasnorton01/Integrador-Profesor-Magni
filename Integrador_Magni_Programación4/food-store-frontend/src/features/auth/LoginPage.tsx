import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import api from '../../api/axios';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const setToken = useAuthStore((state) => state.setToken);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    console.log("Enviando credenciales...");

    try {
      // 1. Enviamos un objeto JSON directo
      // Los nombres de las propiedades deben ser EXACTOS a los del modelo Usuario en Python
      const response = await api.post('/api/login', {
        username: username,
        password: password
      });

      console.log("Respuesta recibida:", response.data);
      
      setToken(response.data.access_token);
      navigate('/');
    } catch (error: any) {
      console.error("Error en el login:", error.response?.data || error.message);
      // FastAPI suele mandar el detalle del error en 'detail'
      const errorMsg = error.response?.data?.detail;
      alert(Array.isArray(errorMsg) ? "Datos inválidos" : (errorMsg || 'Error de servidor'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-extrabold text-center text-slate-800 mb-8">Food Store</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Usuario</label>
            <input 
              type="text" 
              required
              value={username}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" 
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input 
              type="password" 
              required
              value={password}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-orange-500 focus:border-orange-500" 
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full p-3 rounded-lg font-bold text-white transition-colors ${
              isLoading ? 'bg-gray-400' : 'bg-orange-500 hover:bg-orange-600'
            }`}
          >
            {isLoading ? 'Cargando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
}