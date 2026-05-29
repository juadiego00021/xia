'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Pencil, Trash2, ArrowLeft, UserPlus } from 'lucide-react';
import { getClientes, createCliente, updateCliente, deleteCliente } from '@/lib/api/services';
import type { Cliente } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Table from '@/components/ui/Table';
import Input from '@/components/ui/Input';
import SearchInput from '@/components/ui/SearchInput';
import Avatar from '@/components/ui/Avatar';
import Alert from '@/components/ui/Alert';
import { useToast } from '@/components/ui/Toast';

const emptyForm = {
  nombre: '',
  rfc: '',
  email: '',
  telefono: '',
  direccion: '',
};

export default function ClientesPage() {
  const { showToast } = useToast();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Cliente | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['clientes', search],
    queryFn: async () => {
      const params: Record<string, unknown> = {};
      if (search) params.search = search;
      const res = await getClientes(params);
      return res.data ?? [];
    },
  });

  const createMutation = useMutation({
    mutationFn: createCliente,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      closeModal();
      showToast('Cliente creado exitosamente', 'success');
    },
    onError: (err: Error) => {
      setFormError(err.message);
      showToast(err.message || 'Error al crear cliente', 'error');
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Cliente> }) => updateCliente(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      closeModal();
      showToast('Cliente actualizado exitosamente', 'success');
    },
    onError: (err: Error) => {
      setFormError(err.message);
      showToast(err.message || 'Error al actualizar cliente', 'error');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteCliente(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clientes'] });
      setDeleteTarget(null);
      showToast('Cliente eliminado', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al eliminar cliente', 'error'),
  });

  const clientes: Cliente[] = Array.isArray(data) ? data : [];

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setModalOpen(true);
  };

  const openEdit = (cliente: Cliente) => {
    setEditingId(cliente.id);
    setForm({
      nombre: cliente.nombre,
      rfc: cliente.rfc ?? '',
      email: cliente.email ?? '',
      telefono: cliente.telefono ?? '',
      direccion: cliente.direccion ?? '',
    });
    setFormError('');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nombre.trim()) {
      setFormError('El nombre es obligatorio');
      return;
    }
    const payload: Partial<Cliente> = {
      nombre: form.nombre.trim(),
      rfc: form.rfc.trim() || undefined,
      email: form.email.trim() || undefined,
      telefono: form.telefono.trim() || undefined,
      direccion: form.direccion.trim() || undefined,
    };
    if (editingId) {
      updateMutation.mutate({ id: editingId, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const columns = [
    {
      header: 'Nombre',
      accessor: 'nombre' as const,
      cell: (row: Cliente) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.nombre} size="sm" />
          <span className="font-medium text-gray-900">{row.nombre}</span>
        </div>
      ),
    },
    {
      header: 'Código',
      accessor: 'codigo' as const,
      cell: (row: Cliente) => <span className="text-xs text-gray-500 font-mono">{row.codigo}</span>,
    },
    {
      header: 'RFC',
      accessor: 'rfc' as const,
      cell: (row: Cliente) => row.rfc ?? '-',
    },
    {
      header: 'Teléfono',
      accessor: 'telefono' as const,
      cell: (row: Cliente) => row.telefono ?? '-',
    },
    {
      header: 'Email',
      accessor: 'email' as const,
      cell: (row: Cliente) => row.email ?? '-',
    },
    {
      header: '',
      accessor: 'id' as const,
      cell: (row: Cliente) => (
        <div className="flex items-center gap-1">
          <button
            onClick={() => openEdit(row)}
            className="text-gray-400 hover:text-primary-600 transition-colors p-1 rounded-md hover:bg-gray-100"
            title="Editar"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="text-gray-400 hover:text-danger-500 transition-colors p-1 rounded-md hover:bg-gray-100"
            title="Eliminar"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => router.push('/pos/pv')}
          className="text-gray-500 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="text-sm text-gray-500">Gestiona tus clientes para facturación y seguimiento</p>
        </div>
        <Button onClick={openCreate}>
          <UserPlus className="h-4 w-4" />
          Nuevo Cliente
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <SearchInput
            placeholder="Buscar por nombre, RFC o teléfono..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-sm"
          />
        </div>

        <Table
          data={clientes}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No se encontraron clientes. Crea uno nuevo para comenzar."
        />
      </div>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editingId ? 'Editar Cliente' : 'Nuevo Cliente'}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={closeModal}>
              Cancelar
            </Button>
            <Button loading={isSubmitting} onClick={handleSubmit}>
              {editingId ? 'Guardar Cambios' : 'Crear Cliente'}
            </Button>
          </>
        }
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          {formError && (
            <Alert variant="danger" onClose={() => setFormError('')}>
              {formError}
            </Alert>
          )}
          <Input
            label="Nombre *"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            placeholder="Nombre completo del cliente"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="RFC"
              value={form.rfc}
              onChange={(e) => setForm({ ...form, rfc: e.target.value })}
              placeholder="RFC (opcional)"
            />
            <Input
              label="Teléfono"
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              placeholder="Teléfono (opcional)"
            />
          </div>
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="correo@ejemplo.com (opcional)"
          />
          <Input
            label="Dirección"
            value={form.direccion}
            onChange={(e) => setForm({ ...form, direccion: e.target.value })}
            placeholder="Dirección (opcional)"
          />
        </form>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Eliminar cliente"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancelar
            </Button>
            <Button
              variant="danger"
              loading={deleteMutation.isPending}
              onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}
            >
              Eliminar
            </Button>
          </>
        }
      >
        <p className="text-gray-600">
          ¿Estás seguro de eliminar a <strong>{deleteTarget?.nombre}</strong>?
          Esta acción no se puede deshacer.
        </p>
      </Modal>
    </div>
  );
}