export interface Ingrediente {
  id: number;
  nombre: string;
  descripcion?: string; // Opcional porque en el backend puede ser None
  es_alergeno: boolean;
  created_at?: string;
  updated_at?: string;
}
export interface IngredienteList {
  data: Ingrediente[]; // Aquí es donde estaba el error del .data
  total: number;
}