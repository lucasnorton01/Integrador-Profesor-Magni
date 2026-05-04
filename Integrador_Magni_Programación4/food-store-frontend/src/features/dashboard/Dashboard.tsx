import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { insumoService } from '../../api/insumoService';
import { type IngredienteList } from '../../store/types/insumo';

// Data estática para las ventas (puedes dinamizarla después)
const ventasData = [
  { name: 'Lunes', ventas: 4000 },
  { name: 'Martes', ventas: 3000 },
  { name: 'Miércoles', ventas: 5000 },
  { name: 'Jueves', ventas: 2780 },
  { name: 'Viernes', ventas: 1890 },
];

export default function Dashboard() {
  // Obtenemos los insumos para las métricas superiores
  const { data: insumos } = useQuery<IngredienteList>({
    queryKey: ['insumos'],
    queryFn: () => insumoService.getAll(),
  });

  const totalAlergenos = insumos?.data?.filter(i => i.es_alergeno).length || 0;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard de Food Store</h1>

      {/* 1. Métricas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-orange-500">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Insumos</p>
          <p className="text-3xl font-black text-gray-800">{insumos?.total || 0}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-red-500">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Insumos con Alérgenos</p>
          <p className="text-3xl font-black text-gray-800">{totalAlergenos}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-green-500">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Estado Servidor</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <p className="text-lg font-bold text-gray-700">Online (FastAPI)</p>
          </div>
        </div>
      </div>

      {/* 2. Gráfico de Ventas Semanales */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Ventas Semanales</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ventasData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#9ca3af', fontSize: 12}} 
              />
              <Tooltip 
                cursor={{fill: '#fff7ed'}} 
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar 
                dataKey="ventas" 
                fill="#f97316" 
                radius={[6, 6, 0, 0]} 
                barSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Sección de Actividad Reciente o Alertas */}
      <div className="bg-orange-50 border border-orange-100 p-4 rounded-lg">
        <p className="text-sm text-orange-800 font-medium">
          💡 <strong>Tip de Sistemas:</strong> Los datos de insumos se sincronizan automáticamente con la base de datos Postgres mediante TanStack Query.
        </p>
      </div>
    </div>
  );
}