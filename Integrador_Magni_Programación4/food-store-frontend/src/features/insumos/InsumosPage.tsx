import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { insumoService } from '../../api/insumoService';
import { type IngredienteList, type Ingrediente } from '../../store/types/insumo';

export default function InsumosPage() {
  const queryClient = useQueryClient();
  
  // ESTADOS corregidos para el modelo de Tomás
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ 
    nombre: '', 
    descripcion: '', // Antes era stock
    es_alergeno: false // Antes era unidad_medida
  });

  // 1. READ: Obtener insumos
  const { data, isLoading, isError } = useQuery<IngredienteList>({
    queryKey: ['insumos'],
    queryFn: () => insumoService.getAll(),
  });

  // 2. CREATE/UPDATE
  const saveMutation = useMutation({
    mutationFn: (variables: { id?: number; data: any }) => 
      variables.id 
        ? insumoService.update(variables.id, variables.data)
        : insumoService.create(variables.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insumos'] });
      closeModal();
    },
    onError: (error) => alert('Error al procesar: ' + error)
  });

  // 3. DELETE
  const deleteMutation = useMutation({
    mutationFn: (id: number) => insumoService.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['insumos'] }),
    onError: (error) => alert('Error al eliminar: ' + error)
  });

  // FUNCIONES DE APOYO
  const openEditModal = (item: Ingrediente) => {
    setEditingId(item.id);
    setFormData({ 
      nombre: item.nombre, 
      descripcion: item.descripcion || '', 
      es_alergeno: item.es_alergeno 
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ nombre: '', descripcion: '', es_alergeno: false });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate({ id: editingId || undefined, data: formData });
  };

  if (isLoading) return <div className="p-8 text-center text-orange-500 font-bold italic underline">Conectando con FastAPI...</div>;
  if (isError) return <div className="p-8 text-center text-red-500">Error al cargar los insumos de Postgres.</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gestión de Insumos</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition shadow-md font-bold"
        >
          + Nuevo Insumo
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Nombre</th>
              <th className="p-4 font-semibold text-gray-600">Descripción</th>
              <th className="p-4 font-semibold text-gray-600">¿Alérgeno?</th>
              <th className="p-4 font-semibold text-gray-600 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {/* Accedemos a data.data porque tu backend devuelve el objeto IngredienteList */}
            {data?.data?.map((item: Ingrediente) => (
              <tr key={item.id} className="border-b last:border-none hover:bg-gray-50 transition">
                <td className="p-4 font-medium text-gray-700">{item.nombre}</td>
                <td className="p-4 text-gray-600">{item.descripcion || '-'}</td> 
                <td className="p-4 text-gray-600">
                  {item.es_alergeno ? (
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-bold">SÍ</span>
                  ) : (
                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs">No</span>
                  )}
                </td>
                <td className="p-4 text-center">
                  <button onClick={() => openEditModal(item)} className="text-blue-600 mr-4 hover:text-blue-800 transition font-medium">Editar</button>
                  <button 
                    onClick={() => window.confirm(`¿Borrar ${item.nombre}?`) && deleteMutation.mutate(item.id)}
                    className="text-red-600 hover:text-red-800 transition font-medium"
                    disabled={deleteMutation.isPending}
                  >
                    {deleteMutation.isPending ? '...' : 'Borrar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL CORREGIDO */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl border-t-4 border-orange-500">
            <h2 className="text-xl font-bold mb-4">
              {editingId ? 'Actualizar Insumo' : 'Agregar Nuevo Insumo'}
            </h2>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Nombre del Insumo</label>
                <input 
                  type="text" 
                  className="w-full border p-2 rounded mt-1 outline-none focus:ring-2 focus:ring-orange-200"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Descripción</label>
                <textarea 
                  className="w-full border p-2 rounded mt-1 outline-none focus:ring-2 focus:ring-orange-200"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                />
              </div>

              <div className="flex items-center gap-2">
                <input 
                  type="checkbox"
                  id="es_alergeno"
                  checked={formData.es_alergeno}
                  onChange={(e) => setFormData({...formData, es_alergeno: e.target.checked})}
                  className="w-4 h-4 accent-orange-500"
                />
                <label htmlFor="es_alergeno" className="text-sm font-semibold text-gray-700 cursor-pointer">
                  Contiene alérgenos
                </label>
              </div>

              <div className="flex gap-2 mt-4">
                <button type="submit" disabled={saveMutation.isPending} className="flex-1 bg-orange-500 text-white py-2 rounded-lg font-bold hover:bg-orange-600 transition">
                  {saveMutation.isPending ? 'Guardando...' : (editingId ? 'Actualizar' : 'Guardar')}
                </button>
                <button type="button" onClick={closeModal} className="flex-1 bg-gray-100 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}