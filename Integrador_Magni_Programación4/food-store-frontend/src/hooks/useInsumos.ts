import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import { type IngredienteList } from '../store/types/insumo'; 

export const useInsumos = (offset = 0, limit = 20) => {
  const queryClient = useQueryClient();

  // 1. Conexión para obtener datos (GET)
  const getInsumos = useQuery<IngredienteList>({
    queryKey: ['insumos', offset, limit],
    queryFn: async () => {
      // Usamos el endpoint que definiste en tu router de Python
      const response = await api.get<IngredienteList>('/ingredientes/', {
        params: { offset, limit }
      });
      return response.data; // Esto devuelve el objeto con la lista 'items'
    },
  });

  // 2. Conexión para borrar (DELETE)
  const deleteInsumo = useMutation({
    mutationFn: async (id: number) => {
      // Coincide con @router.delete("/{ingrediente_id}") de tu backend
      await api.delete(`/ingredientes/${id}`);
    },
    onSuccess: () => {
      // Refresca la lista automáticamente después de borrar
      queryClient.invalidateQueries({ queryKey: ['insumos'] });
    },
  });

  return { getInsumos, deleteInsumo };
};