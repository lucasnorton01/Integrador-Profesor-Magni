import api from './axios';
import { type Ingrediente, type IngredienteList } from '../store/types/insumo';

export const insumoService = {
  // GET: Obtener todos los ingredientes
  getAll: async (offset = 0, limit = 20): Promise<IngredienteList> => {
    const response = await api.get<IngredienteList>('/ingredientes/', {
      params: { offset, limit },
    });
    return response.data;
  },

  // POST: Crear (Usamos Partial para permitir enviar datos sin ID)
  create: async (data: Partial<Ingrediente>): Promise<Ingrediente> => {
    const response = await api.post<Ingrediente>('/ingredientes/', data);
    return response.data;
  },

  // DELETE: Eliminar por ID
  delete: async (id: number): Promise<void> => {
    await api.delete(`/ingredientes/${id}`);
  },

  // PATCH: Actualizar (Aquí es donde suele saltar el error de T)
  update: async (id: number, data: Partial<Ingrediente>): Promise<Ingrediente> => {
    const response = await api.patch<Ingrediente>(`/ingredientes/${id}`, data);
    return response.data;
  }
};