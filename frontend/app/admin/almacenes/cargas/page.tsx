'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import {
  getCargas,
  getAlmacenes,
  updateCargaEstatus,
  createCarga,
} from '@/lib/api/services';
import type { Carga, Almacen } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Select from '@/components/ui/Select';
import Input from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';

const ESTATUS_MAP: Record<string, { label: string; variant: 'warning' | 'info' | 'success' }> = {
  PENDIENTE: { label: 'Pendiente', variant: 'warning' },
  EN_PROCESO: { label: 'En Proceso', variant: 'info' },
  COMPLETADA: { label: 'Completada', variant: 'success' },
};

const NEXT_STATUS: Record<string, string> = {
  PENDIENTE: 'EN_PROCESO',
  EN_PROCESO: 'COMPLETADA',
};

export default function CargasPage() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [newFolio, setNewFolio] = useState('');
  const [newAlmacenId, setNewAlmacenId] = useState<number | null>(null);

  const { data: almacenesData } = useQuery({
    queryKey: ['almacenes'],
    queryFn: async () => {
      const res = await getAlmacenes();
      return res.data;
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: ['cargas', filter],
    queryFn: async () => {
      const params: Record<string, unknown> = {};
      if (filter) params.estatus = filter;
      const res = await getCargas(params);
      return res.data;
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, estatus }: { id: number; estatus: string }) =>
      updateCargaEstatus(id, estatus),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cargas'] }),
  });

  const createMutation = useMutation({
    mutationFn: (payload: { folio: string; almacen_id: number }) =>
      createCarga(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cargas'] });
      setShowCreate(false);
      setNewFolio('');
      setNewAlmacenId(null);
    },
  });

  const cargas: Carga[] = Array.isArray(data) ? data : [];

  const almacenOptions =
    almacenesData?.map((a: Almacen) => ({
      value: a.id,
      label: a.descripcion,
    })) ?? [];

  const filterOptions = [
    { value: '', label: 'Todos los estatus' },
    { value: 'PENDIENTE', label: 'Pendientes' },
    { value: 'EN_PROCESO', label: 'En Proceso' },
    { value: 'COMPLETADA', label: 'Completadas' },
  ];

  const columns = [
    {
      header: 'Folio',
      accessor: 'folio' as const,
    },
    {
      header: 'Almacén',
      accessor: 'almacen' as const,
      cell: (row: Carga) => row.almacen?.descripcion ?? '-',
    },
    {
      header: 'Estatus',
      accessor: 'estatus' as const,
      cell: (row: Carga) => {
        const info = ESTATUS_MAP[row.estatus] ?? { label: row.estatus, variant: 'neutral' as const };
        return <Badge variant={info.variant}>{info.label}</Badge>;
      },
    },
    {
      header: 'Fecha',
      accessor: 'fecha' as const,
      cell: (row: Carga) =>
        new Date(row.fecha).toLocaleDateString('es-MX', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
    },
    {
      header: 'Usuario',
      accessor: 'user' as const,
      cell: (row: Carga) => row.user?.name ?? '-',
    },
    {
      header: '',
      accessor: 'id' as const,
      cell: (row: Carga) => {
        const next = NEXT_STATUS[row.estatus];
        if (!next) return null;
        return (
          <Button
            size="sm"
            variant="outline"
            onClick={() => updateMutation.mutate({ id: row.id, estatus: next })}
            loading={updateMutation.isPending}
          >
            {next === 'EN_PROCESO' ? 'Procesar' : 'Completar'}
          </Button>
        );
      },
    },
  ];

  return (
    <div>
      <PageHeader
        title="Cargas de Almacén"
        action={
          <Button onClick={() => setShowCreate(true)}>
            <Plus className="h-4 w-4" />
            Nueva Carga
          </Button>
        }
      />

      <div className="mb-4">
        <Select
          options={filterOptions}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filtrar por estatus"
          className="max-w-xs"
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <Table
          data={cargas}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No se encontraron cargas"
        />
      </div>

      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Nueva Carga"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (newAlmacenId) {
              createMutation.mutate({
                folio: newFolio,
                almacen_id: newAlmacenId,
              });
            }
          }}
          className="space-y-4"
        >
          <Input
            label="Folio"
            value={newFolio}
            onChange={(e) => setNewFolio(e.target.value)}
            placeholder="Ej: C-2024-001"
          />
          <Select
            label="Almacén"
            options={almacenOptions}
            value={newAlmacenId ?? ''}
            onChange={(e) => setNewAlmacenId(Number(e.target.value))}
            placeholder="Seleccionar almacén"
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setShowCreate(false)}>
              Cancelar
            </Button>
            <Button type="submit" loading={createMutation.isPending} disabled={!newAlmacenId}>
              Crear Carga
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}