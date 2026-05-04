import { useForm } from '@tanstack/react-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';

export default function InsumoForm({ onClose }: { onClose: () => void }) {
  const queryClient = useQueryClient();

  // 1. Definimos la mutación para enviar los datos al backend
  const mutation = useMutation({
    mutationFn: (newInsumo: any) => api.post('/insumos', newInsumo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insumos'] });
      onClose();
    },
  });

  // 2. Aquí es donde USAMOS useForm para que desaparezca el error
  const form = useForm({
    defaultValues: {
      nombre: '',
      cantidad: 0,
      precio_unitario: 0,
    },
    onSubmit: async ({ value }) => {
      mutation.mutate(value);
    },
  });

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-xl max-w-sm w-full shadow-2xl">
        <h3 className="text-xl font-bold mb-4 text-slate-800">Nuevo Insumo</h3>
        
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          {/* Campo Nombre */}
          <form.Field
            name="nombre"
            children={(field) => (
              <div className="mb-3">
                <label className="text-sm font-medium">Nombre</label>
                <input
                  className="w-full border p-2 rounded-lg mt-1"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Ej: Harina"
                />
              </div>
            )}
          />

          {/* Campo Cantidad */}
          <form.Field
            name="cantidad"
            children={(field) => (
              <div className="mb-3">
                <label className="text-sm font-medium">Cantidad</label>
                <input
                  type="number"
                  className="w-full border p-2 rounded-lg mt-1"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                />
              </div>
            )}
          />

          <div className="flex gap-3 mt-6">
            <button
              onClick={onClose}
              type="button"
              className="flex-1 bg-gray-100 p-2 rounded-lg font-medium hover:bg-gray-200"
            >
              Cancelar
            </button>
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="flex-1 bg-orange-500 text-white p-2 rounded-lg font-bold hover:bg-orange-600 disabled:opacity-50"
                >
                  {isSubmitting ? 'Guardando...' : 'Guardar'}
                </button>
              )}
            />
          </div>
        </form>
      </div>
    </div>
  );
}