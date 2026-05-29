'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Tag } from 'lucide-react';
import {
  getMarcas, createMarca, updateMarca, deleteMarca,
  getFabricantes, createFabricante, updateFabricante, deleteFabricante,
  getSegmentos, createSegmento, updateSegmento, deleteSegmento,
  getPresentaciones, createPresentacion, updatePresentacion, deletePresentacion,
  getUnidades, createUnidad, updateUnidad, deleteUnidad,
  getSubUnidades, createSubUnidad, updateSubUnidad, deleteSubUnidad,
} from '@/lib/api/services';
import type { Marca, Fabricante, Segmento, Presentacion, Unidad, SubUnidad } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Table from '@/components/ui/Table';
import Input from '@/components/ui/Input';
import Checkbox from '@/components/ui/Checkbox';
import Badge from '@/components/ui/Badge';
import Tabs from '@/components/ui/Tabs';
import { PageHeader } from '@/components/ui/PageHeader';
import { useToast } from '@/components/ui/Toast';

type CatalogTab = 'marcas' | 'fabricantes' | 'segmentos' | 'presentaciones' | 'unidades' | 'sub-unidades';

interface CatalogConfig<T> {
  key: CatalogTab;
  label: string;
  get: () => Promise<{ data: T[] }>;
  create: (payload: Partial<T>) => Promise<unknown>;
  update: (id: number, payload: Partial<T>) => Promise<unknown>;
  remove: (id: number) => Promise<unknown>;
}

export default function CatalogosPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<CatalogTab>('marcas');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [form, setForm] = useState({ codigo: '', descripcion: '', activo: true });
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const tabs: { key: string; label: string }[] = [
    { key: 'marcas', label: 'Marcas' },
    { key: 'fabricantes', label: 'Fabricantes' },
    { key: 'segmentos', label: 'Segmentos' },
    { key: 'presentaciones', label: 'Presentaciones' },
    { key: 'unidades', label: 'Unidades' },
    { key: 'sub-unidades', label: 'Sub-unidades' },
  ];

  const { data, isLoading } = useQuery({
    queryKey: [activeTab],
    queryFn: async () => {
      switch (activeTab) {
        case 'marcas': return (await getMarcas()).data ?? [];
        case 'fabricantes': return (await getFabricantes()).data ?? [];
        case 'segmentos': return (await getSegmentos()).data ?? [];
        case 'presentaciones': return (await getPresentaciones()).data ?? [];
        case 'unidades': return (await getUnidades()).data ?? [];
        case 'sub-unidades': return (await getSubUnidades()).data ?? [];
      }
    },
  });

  const items: any[] = Array.isArray(data) ? data : [];

  const mutationCreate = useMutation({
    mutationFn: async (payload: any) => {
      switch (activeTab) {
        case 'marcas': return createMarca(payload);
        case 'fabricantes': return createFabricante(payload);
        case 'segmentos': return createSegmento(payload);
        case 'presentaciones': return createPresentacion(payload);
        case 'unidades': return createUnidad(payload);
        case 'sub-unidades': return createSubUnidad(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [activeTab] });
      setModalOpen(false);
      showToast('Creado exitosamente', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al crear', 'error'),
  });

  const mutationUpdate = useMutation({
    mutationFn: async ({ id, payload }: { id: number; payload: any }) => {
      switch (activeTab) {
        case 'marcas': return updateMarca(id, payload);
        case 'fabricantes': return updateFabricante(id, payload);
        case 'segmentos': return updateSegmento(id, payload);
        case 'presentaciones': return updatePresentacion(id, payload);
        case 'unidades': return updateUnidad(id, payload);
        case 'sub-unidades': return updateSubUnidad(id, payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [activeTab] });
      setModalOpen(false);
      showToast('Actualizado exitosamente', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al actualizar', 'error'),
  });

  const mutationDelete = useMutation({
    mutationFn: async (id: number) => {
      switch (activeTab) {
        case 'marcas': return deleteMarca(id);
        case 'fabricantes': return deleteFabricante(id);
        case 'segmentos': return deleteSegmento(id);
        case 'presentaciones': return deletePresentacion(id);
        case 'unidades': return deleteUnidad(id);
        case 'sub-unidades': return deleteSubUnidad(id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [activeTab] });
      setDeleteTarget(null);
      showToast('Eliminado exitosamente', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al eliminar', 'error'),
  });

  const openCreate = () => {
    setEditingItem(null);
    setForm({ codigo: '', descripcion: '', activo: true });
    setModalOpen(true);
  };

  const openEdit = (item: any) => {
    setEditingItem(item);
    setForm({
      codigo: item.codigo ?? '',
      descripcion: item.descripcion ?? '',
      activo: item.activo ?? true,
    });
    setModalOpen(true);
  };

  const handleSubmit = () => {
    const payload: any = { ...form, activo: form.activo };
    if (!payload.codigo.trim() || !payload.descripcion.trim()) return;
    if (editingItem) {
      mutationUpdate.mutate({ id: editingItem.id, payload });
    } else {
      mutationCreate.mutate(payload);
    }
  };

  const columns = [
    { header: 'Código', accessor: 'codigo' as const },
    { header: 'Descripción', accessor: 'descripcion' as const },
    {
      header: 'Activo',
      accessor: 'activo' as const,
      cell: (row: any) => (
        <Badge variant={row.activo ? 'success' : 'neutral'}>
          {row.activo ? 'Activo' : 'Inactivo'}
        </Badge>
      ),
    },
    {
      header: '',
      accessor: 'id' as const,
      cell: (row: any) => (
        <div className="flex items-center gap-1">
          <button onClick={() => openEdit(row)} className="text-gray-400 hover:text-primary-600 transition-colors p-1 rounded-md hover:bg-gray-100" title="Editar">
            <Pencil className="h-4 w-4" />
          </button>
          <button onClick={() => setDeleteTarget(row)} className="text-gray-400 hover:text-danger-500 transition-colors p-1 rounded-md hover:bg-gray-100" title="Eliminar">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Catálogos"
        subtitle="Administra marcas, fabricantes, segmentos y más"
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Nuevo
          </Button>
        }
      />

      <Tabs tabs={tabs} activeKey={activeTab} onChange={(key) => setActiveTab(key as CatalogTab)} className="mb-6" />

      <div className="bg-white rounded-xl border border-gray-200">
        <Table
          data={items}
          columns={columns}
          isLoading={isLoading}
          emptyMessage={`No hay ${tabs.find((t) => t.key === activeTab)?.label.toLowerCase()} registrados`}
        />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Editar' : 'Nuevo'}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button loading={mutationCreate.isPending || mutationUpdate.isPending} onClick={handleSubmit}>
              <Tag className="h-4 w-4" />
              {editingItem ? 'Guardar Cambios' : 'Crear'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Código *"
            value={form.codigo}
            onChange={(e) => setForm({ ...form, codigo: e.target.value })}
            placeholder="Ej: 001"
          />
          <Input
            label="Descripción *"
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            placeholder="Nombre"
          />
          <Checkbox
            label="Activo"
            checked={form.activo}
            onChange={(e) => setForm({ ...form, activo: e.target.checked })}
          />
        </div>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Eliminar"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancelar</Button>
            <Button
              variant="danger"
              loading={mutationDelete.isPending}
              onClick={() => deleteTarget && mutationDelete.mutate(deleteTarget.id)}
            >
              Eliminar
            </Button>
          </>
        }
      >
        <p className="text-gray-600">
          ¿Estás seguro de eliminar <strong>{deleteTarget?.descripcion}</strong>?
        </p>
      </Modal>
    </div>
  );
}