'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Package } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import {
  getProductos, createProducto, updateProducto, deleteProducto,
  getMarcas, getFabricantes, getSegmentos, getPresentaciones, getUnidades, getSubUnidades,
} from '@/lib/api/services';
import type { Producto } from '@/types';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Modal from '@/components/ui/Modal';
import Table from '@/components/ui/Table';
import SearchInput from '@/components/ui/SearchInput';
import Checkbox from '@/components/ui/Checkbox';
import Badge from '@/components/ui/Badge';
import { PageHeader } from '@/components/ui/PageHeader';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMemo } from 'react';

const productoSchema = z.object({
  sku: z.string().min(1, 'El SKU es obligatorio'),
  codigo_barras: z.string().optional(),
  descripcion: z.string().min(1, 'La descripción es obligatoria'),
  marca_id: z.coerce.number().min(1, 'Selecciona una marca'),
  fabricante_id: z.coerce.number().min(1, 'Selecciona un fabricante'),
  segmento_id: z.coerce.number().min(1, 'Selecciona un segmento'),
  presentacion_id: z.coerce.number().min(1, 'Selecciona una presentación'),
  unidad_id: z.coerce.number().min(1, 'Selecciona una unidad'),
  sub_unidad_id: z.coerce.number().optional(),
  precio_compra: z.coerce.number().min(0, 'Debe ser >= 0'),
  precio_venta: z.coerce.number().min(0, 'Debe ser >= 0'),
  stock_minimo: z.coerce.number().min(0, 'Debe ser >= 0'),
  stock_maximo: z.coerce.number().min(0, 'Debe ser >= 0'),
  iva: z.coerce.number().min(0).max(100),
  ieps: z.coerce.number().min(0).max(100),
  activo: z.boolean().default(true),
});

type ProductoForm = z.infer<typeof productoSchema>;
const emptyForm: ProductoForm = { sku: '', codigo_barras: '', descripcion: '', marca_id: 0, fabricante_id: 0, segmento_id: 0, presentacion_id: 0, unidad_id: 0, sub_unidad_id: undefined, precio_compra: 0, precio_venta: 0, stock_minimo: 0, stock_maximo: 0, iva: 16, ieps: 0, activo: true };

export default function ProductosPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Producto | null>(null);
  const perPage = 10;

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProductoForm>({
    resolver: zodResolver(productoSchema),
    defaultValues: emptyForm,
  });

  const { data: productosData, isLoading } = useQuery({
    queryKey: ['productos', search, page],
    queryFn: async () => { const res = await getProductos({ search, page, per_page: perPage }); return res; },
  });

  const { data: marcasData } = useQuery({ queryKey: ['marcas'], queryFn: async () => { const res = await getMarcas(); return res.data ?? []; } });
  const { data: fabricantesData } = useQuery({ queryKey: ['fabricantes'], queryFn: async () => { const res = await getFabricantes(); return res.data ?? []; } });
  const { data: segmentosData } = useQuery({ queryKey: ['segmentos'], queryFn: async () => { const res = await getSegmentos(); return res.data ?? []; } });
  const { data: presentacionesData } = useQuery({ queryKey: ['presentaciones'], queryFn: async () => { const res = await getPresentaciones(); return res.data ?? []; } });
  const { data: unidadesData } = useQuery({ queryKey: ['unidades'], queryFn: async () => { const res = await getUnidades(); return res.data ?? []; } });
  const { data: subUnidadesData } = useQuery({ queryKey: ['sub-unidades'], queryFn: async () => { const res = await getSubUnidades(); return res.data ?? []; } });

  const marcasOpts = useMemo(() => (marcasData ?? []).map((m) => ({ value: m.id, label: m.descripcion })), [marcasData]);
  const fabricantesOpts = useMemo(() => (fabricantesData ?? []).map((f) => ({ value: f.id, label: f.descripcion })), [fabricantesData]);
  const segmentosOpts = useMemo(() => (segmentosData ?? []).map((s) => ({ value: s.id, label: s.descripcion })), [segmentosData]);
  const presentacionesOpts = useMemo(() => (presentacionesData ?? []).map((p) => ({ value: p.id, label: p.descripcion })), [presentacionesData]);
  const unidadesOpts = useMemo(() => (unidadesData ?? []).map((u) => ({ value: u.id, label: u.descripcion })), [unidadesData]);
  const subUnidadesOpts = useMemo(() => [{ value: 0, label: 'Ninguna' }, ...(subUnidadesData ?? []).map((s) => ({ value: s.id, label: s.descripcion }))], [subUnidadesData]);

  const createMutation = useMutation({
    mutationFn: createProducto,
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['productos'] }); closeModal(); showToast('Producto creado exitosamente', 'success'); },
    onError: (err: Error) => showToast(err.message || 'Error al crear producto', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Producto> }) => updateProducto(id, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['productos'] }); closeModal(); showToast('Producto actualizado exitosamente', 'success'); },
    onError: (err: Error) => showToast(err.message || 'Error al actualizar producto', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteProducto(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['productos'] }); setDeleteTarget(null); showToast('Producto eliminado', 'success'); },
    onError: (err: Error) => showToast(err.message || 'Error al eliminar producto', 'error'),
  });

  const productos: Producto[] = productosData?.data ?? [];

  const openCreate = () => { setEditingId(null); reset(emptyForm); setModalOpen(true); };
  const openEdit = (producto: Producto) => {
    setEditingId(producto.id);
    reset({ sku: producto.sku, codigo_barras: producto.codigo_barras ?? '', descripcion: producto.descripcion, marca_id: producto.marca_id, fabricante_id: producto.fabricante_id, segmento_id: producto.segmento_id, presentacion_id: producto.presentacion_id, unidad_id: producto.unidad_id, sub_unidad_id: producto.sub_unidad_id ?? 0, precio_compra: producto.precio_compra, precio_venta: producto.precio_venta, stock_minimo: producto.stock_minimo, stock_maximo: producto.stock_maximo, iva: producto.iva, ieps: producto.ieps, activo: producto.activo });
    setModalOpen(true);
  };
  const closeModal = () => { setModalOpen(false); setEditingId(null); reset(emptyForm); };

  const onSubmit = (data: ProductoForm) => {
    const payload: Record<string, unknown> = { ...data };
    if (payload.sub_unidad_id === 0) delete payload.sub_unidad_id;
    if (editingId) { updateMutation.mutate({ id: editingId, data: payload }); } else { createMutation.mutate(payload); }
  };

  const columns = [
    { header: 'SKU', accessor: 'sku' as const },
    { header: 'Descripción', accessor: 'descripcion' as const },
    { header: 'Marca', accessor: 'marca' as const, cell: (row: Producto) => row.marca?.descripcion ?? '-' },
    { header: 'Precio Venta', accessor: 'precio_venta' as const, cell: (row: Producto) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(row.precio_venta) },
    { header: 'Stock Min', accessor: 'stock_minimo' as const },
    { header: 'Activo', accessor: 'activo' as const, cell: (row: Producto) => <Badge variant={row.activo ? 'success' : 'neutral'}>{row.activo ? 'Activo' : 'Inactivo'}</Badge> },
    { header: '', accessor: 'id' as const, cell: (row: Producto) => (
      <div className="flex items-center gap-1">
        <button onClick={() => openEdit(row)} className="text-gray-400 hover:text-violet-600 transition-colors p-1.5 rounded-lg hover:bg-violet-50" title="Editar"><Pencil className="h-4 w-4" /></button>
        <button onClick={() => setDeleteTarget(row)} className="text-gray-400 hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-red-50" title="Eliminar"><Trash2 className="h-4 w-4" /></button>
      </div>
    )},
  ];

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div>
      <PageHeader title="Productos" subtitle="Gestiona tu catálogo de productos" action={<Button onClick={openCreate}><Plus className="h-4 w-4" />Nuevo Producto</Button>} />

      <div className="table-container">
        <div className="p-4 border-b border-gray-100">
          <SearchInput placeholder="Buscar por SKU o descripción..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="max-w-sm" />
        </div>
        <Table data={productos} columns={columns} isLoading={isLoading} emptyMessage="No se encontraron productos. Crea uno nuevo para comenzar." />
        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-400">Mostrando {productos.length} resultados</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Anterior</Button>
            <Button variant="outline" size="sm" onClick={() => setPage((p) => p + 1)}>Siguiente</Button>
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={closeModal} title={editingId ? 'Editar Producto' : 'Nuevo Producto'} size="xl" footer={<><Button variant="outline" onClick={closeModal}>Cancelar</Button><Button loading={isSubmitting} onClick={handleSubmit(onSubmit)}><Package className="h-4 w-4" />{editingId ? 'Guardar Cambios' : 'Crear Producto'}</Button></>}>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="SKU *" {...register('sku')} error={errors.sku?.message} />
            <Input label="Código de Barras" {...register('codigo_barras')} />
            <div className="md:col-span-2"><Input label="Descripción *" {...register('descripcion')} error={errors.descripcion?.message} /></div>
            <Select label="Marca *" options={marcasOpts} placeholder="Selecciona..." {...register('marca_id')} error={errors.marca_id?.message} />
            <Select label="Fabricante *" options={fabricantesOpts} placeholder="Selecciona..." {...register('fabricante_id')} error={errors.fabricante_id?.message} />
            <Select label="Segmento *" options={segmentosOpts} placeholder="Selecciona..." {...register('segmento_id')} error={errors.segmento_id?.message} />
            <Select label="Presentación *" options={presentacionesOpts} placeholder="Selecciona..." {...register('presentacion_id')} error={errors.presentacion_id?.message} />
            <Select label="Unidad *" options={unidadesOpts} placeholder="Selecciona..." {...register('unidad_id')} error={errors.unidad_id?.message} />
            <Select label="Sub-unidad" options={subUnidadesOpts} placeholder="Selecciona..." {...register('sub_unidad_id')} />
            <Input label="Precio Compra *" type="number" step="0.01" {...register('precio_compra')} error={errors.precio_compra?.message} />
            <Input label="Precio Venta *" type="number" step="0.01" {...register('precio_venta')} error={errors.precio_venta?.message} />
            <Input label="Stock Mínimo *" type="number" {...register('stock_minimo')} error={errors.stock_minimo?.message} />
            <Input label="Stock Máximo *" type="number" {...register('stock_maximo')} error={errors.stock_maximo?.message} />
            <Input label="IVA (%) *" type="number" step="0.01" {...register('iva')} error={errors.iva?.message} />
            <Input label="IEPS (%) *" type="number" step="0.01" {...register('ieps')} error={errors.ieps?.message} />
            <div className="md:col-span-2 pt-2"><Checkbox label="Producto activo" {...register('activo')} /></div>
          </div>
        </form>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Eliminar producto" footer={<><Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancelar</Button><Button variant="danger" loading={deleteMutation.isPending} onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}>Eliminar</Button></>}>
        <p className="text-gray-600">¿Estás seguro de eliminar <strong>{deleteTarget?.descripcion}</strong>? Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
}