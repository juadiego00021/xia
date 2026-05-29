'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import {
  getInventarioByAlmacen,
  getAlmacenes,
  ajustarStock,
} from '@/lib/api/services';
import type { Inventario, Almacen } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import SearchInput from '@/components/ui/SearchInput';
import { PageHeader } from '@/components/ui/PageHeader';

export default function StockPage() {
  const queryClient = useQueryClient();
  const [almacenId, setAlmacenId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [ajusteTarget, setAjusteTarget] = useState<Inventario | null>(null);
  const [ajusteCantidad, setAjusteCantidad] = useState(0);
  const [ajusteTipo, setAjusteTipo] = useState<'ENTRADA' | 'SALIDA'>('ENTRADA');
  const [ajusteMotivo, setAjusteMotivo] = useState('');

  const { data: almacenesData } = useQuery({
    queryKey: ['almacenes'],
    queryFn: async () => {
      const res = await getAlmacenes();
      return res.data ?? [];
    },
  });

  const almacenes: Almacen[] = Array.isArray(almacenesData) ? almacenesData : [];

  const { data, isLoading } = useQuery({
    queryKey: ['inventario', almacenId, search],
    queryFn: async () => {
      if (!almacenId) return [];
      const res = await getInventarioByAlmacen(almacenId);
      let items: Inventario[] = Array.isArray(res.data) ? res.data : [];
      if (search) {
        const s = search.toLowerCase();
        items = items.filter(
          (i) =>
            i.producto?.sku?.toLowerCase().includes(s) ||
            i.producto?.descripcion?.toLowerCase().includes(s)
        );
      }
      return items;
    },
    enabled: !!almacenId,
  });

  const ajusteMutation = useMutation({
    mutationFn: () =>
      ajustarStock({
        almacen_id: ajusteTarget!.almacen_id,
        producto_id: ajusteTarget!.producto_id,
        cantidad: ajusteCantidad,
        tipo: ajusteTipo,
        motivo: ajusteMotivo || undefined,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventario'] });
      setAjusteTarget(null);
    },
  });

  const inventario: Inventario[] = Array.isArray(data) ? data : [];

  const almacenOptions = almacenes.map((a) => ({
    value: a.id,
    label: a.descripcion,
  }));

  const columns = [
    {
      header: 'Producto',
      accessor: 'producto' as const,
      cell: (row: Inventario) => (
        <div>
          <p className="font-medium text-gray-900">{row.producto?.descripcion}</p>
          <p className="text-xs text-gray-500">{row.producto?.sku}</p>
        </div>
      ),
    },
    {
      header: 'Stock Actual',
      accessor: 'stock_actual' as const,
    },
    {
      header: 'Stock Min',
      accessor: 'stock_minimo' as const,
    },
    {
      header: 'Stock Max',
      accessor: 'stock_maximo' as const,
    },
    {
      header: 'Estado',
      accessor: 'stock_actual' as const,
      cell: (row: Inventario) =>
        row.stock_actual <= row.stock_minimo ? (
          <Badge variant="danger">Bajo</Badge>
        ) : row.stock_actual >= row.stock_maximo ? (
          <Badge variant="warning">Alto</Badge>
        ) : (
          <Badge variant="success">Normal</Badge>
        ),
    },
    {
      header: '',
      accessor: 'id' as const,
      cell: (row: Inventario) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setAjusteTarget(row);
            setAjusteCantidad(0);
            setAjusteTipo('ENTRADA');
            setAjusteMotivo('');
          }}
        >
          Ajustar
        </Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Inventario" />

      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-64">
          <Select
            label="Almacén"
            options={almacenOptions}
            value={almacenId ?? ''}
            onChange={(e) => setAlmacenId(e.target.value ? Number(e.target.value) : null)}
            placeholder="Seleccionar almacén"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">&nbsp;</label>
          <SearchInput
            placeholder="Buscar por SKU o descripción..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {!almacenId && (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
          Selecciona un almacén para ver su inventario
        </div>
      )}

      {almacenId && (
        <div className="bg-white rounded-xl border border-gray-200">
          <Table
            data={inventario}
            columns={columns}
            isLoading={isLoading}
            emptyMessage="No se encontraron productos en inventario"
          />
        </div>
      )}

      <Modal
        open={!!ajusteTarget}
        onClose={() => setAjusteTarget(null)}
        title={`Ajustar Stock - ${ajusteTarget?.producto?.descripcion ?? ''}`}
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            Stock actual: <strong>{ajusteTarget?.stock_actual}</strong>
          </p>
          <Select
            label="Tipo de ajuste"
            value={ajusteTipo}
            onChange={(e) => setAjusteTipo(e.target.value as 'ENTRADA' | 'SALIDA')}
            options={[
              { value: 'ENTRADA', label: 'Aumentar (Entrada)' },
              { value: 'SALIDA', label: 'Disminuir (Salida)' },
            ]}
          />
          <Input
            label="Cantidad"
            type="number"
            min={1}
            value={ajusteCantidad || ''}
            onChange={(e) => setAjusteCantidad(Number(e.target.value))}
          />
          <Input
            label="Motivo (opcional)"
            value={ajusteMotivo}
            onChange={(e) => setAjusteMotivo(e.target.value)}
            placeholder="Ej: Merma, ajuste manual"
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setAjusteTarget(null)}>
              Cancelar
            </Button>
            <Button
              onClick={() => ajusteMutation.mutate()}
              loading={ajusteMutation.isPending}
              disabled={ajusteCantidad <= 0}
            >
              Confirmar Ajuste
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}