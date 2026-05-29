'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Save, Store } from 'lucide-react';
import { getConfiguracion, updateConfiguracion } from '@/lib/api/services';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';
import { PageHeader } from '@/components/ui/PageHeader';

export default function EmpresaPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [form, setForm] = useState<Record<string, string>>({});

  const { data, isLoading } = useQuery({
    queryKey: ['configuracion'],
    queryFn: async () => {
      const res = await getConfiguracion();
      const config = res.data as Record<string, string>;
      return config;
    },
  });

  useEffect(() => {
    if (data) {
      setForm({
        nombre_tienda: data.nombre_tienda ?? 'XIA POS',
        direccion: data.direccion ?? '',
        telefono: data.telefono ?? '',
        rfc_empresa: data.rfc_empresa ?? '',
        iva_default: data.iva_default ?? '16',
        mensaje_ticket: data.mensaje_ticket ?? '¡Gracias por su compra!',
        ...data,
      });
    }
  }, [data]);

  const updateMutation = useMutation({
    mutationFn: () => updateConfiguracion(form),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['configuracion'] });
      showToast('Configuración guardada exitosamente', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al guardar', 'error'),
  });

  return (
    <div>
      <PageHeader
        title="Configuración de Empresa"
        subtitle="Datos que aparecen en el ticket y en el sistema"
        action={
          <Button onClick={() => updateMutation.mutate()} loading={updateMutation.isPending}>
            <Save className="h-4 w-4" />
            Guardar Cambios
          </Button>
        }
      />

      <div className="bg-white rounded-xl border border-gray-200 p-6 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center">
            <Store className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Información General</h2>
            <p className="text-sm text-gray-500">Estos datos aparecen en el ticket de venta</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nombre de la tienda"
            value={form.nombre_tienda ?? ''}
            onChange={(e) => setForm({ ...form, nombre_tienda: e.target.value })}
            placeholder="Ej: Mi Tienda S.A. de C.V."
          />
          <Input
            label="RFC"
            value={form.rfc_empresa ?? ''}
            onChange={(e) => setForm({ ...form, rfc_empresa: e.target.value })}
            placeholder="RFC de la empresa"
          />
          <div className="md:col-span-2">
            <Input
              label="Dirección"
              value={form.direccion ?? ''}
              onChange={(e) => setForm({ ...form, direccion: e.target.value })}
              placeholder="Dirección fiscal"
            />
          </div>
          <Input
            label="Teléfono"
            value={form.telefono ?? ''}
            onChange={(e) => setForm({ ...form, telefono: e.target.value })}
            placeholder="Teléfono de contacto"
          />
          <Input
            label="IVA por defecto (%)"
            type="number"
            value={form.iva_default ?? ''}
            onChange={(e) => setForm({ ...form, iva_default: e.target.value })}
            placeholder="16"
          />
          <div className="md:col-span-2">
            <Textarea
              label="Mensaje en ticket"
              value={form.mensaje_ticket ?? ''}
              onChange={(e) => setForm({ ...form, mensaje_ticket: e.target.value })}
              placeholder="¡Gracias por su compra!"
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  );
}