'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Shield } from 'lucide-react';
import { getUsuarios, createUsuario, updateUsuario, deleteUsuario } from '@/lib/api/services';
import type { User as UserType } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Table from '@/components/ui/Table';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Checkbox from '@/components/ui/Checkbox';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { PageHeader } from '@/components/ui/PageHeader';
import { useToast } from '@/components/ui/Toast';

export default function UsuariosPage() {
  const { showToast } = useToast();
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UserType | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'cajero', activo: true });

  const { data, isLoading } = useQuery({
    queryKey: ['usuarios'],
    queryFn: async () => {
      const res = await getUsuarios();
      return res.data ?? [];
    },
  });

  const createMutation = useMutation({
    mutationFn: createUsuario,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      setModalOpen(false);
      showToast('Usuario creado exitosamente', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al crear usuario', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<UserType> }) => updateUsuario(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      setModalOpen(false);
      showToast('Usuario actualizado exitosamente', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al actualizar usuario', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUsuario,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      setDeleteTarget(null);
      showToast('Usuario eliminado', 'success');
    },
    onError: (err: Error) => showToast(err.message || 'Error al eliminar usuario', 'error'),
  });

  const usuarios: UserType[] = Array.isArray(data) ? data : [];

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: '', email: '', password: '', role: 'cajero', activo: true });
    setModalOpen(true);
  };

  const openEdit = (user: UserType) => {
    setEditingId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role ?? 'cajero',
      activo: user.activo ?? true,
    });
    setModalOpen(true);
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    const payload: any = {
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      activo: form.activo,
    };
    if (form.password.trim()) payload.password = form.password.trim();

    if (editingId) {
      updateMutation.mutate({ id: editingId, data: payload });
    } else {
      if (!form.password.trim()) {
        showToast('La contraseña es obligatoria para nuevos usuarios', 'error');
        return;
      }
      createMutation.mutate(payload);
    }
  };

  const columns = [
    {
      header: 'Nombre',
      accessor: 'name' as const,
      cell: (row: UserType) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.name ?? 'U'} size="sm" />
          <span className="font-medium text-gray-900">{row.name}</span>
        </div>
      ),
    },
    { header: 'Email', accessor: 'email' as const },
    {
      header: 'Rol',
      accessor: 'role' as const,
      cell: (row: UserType) => (
        <Badge variant={row.role === 'admin' ? 'info' : 'neutral'}>
          {row.role === 'admin' ? 'Administrador' : 'Cajero'}
        </Badge>
      ),
    },
    {
      header: 'Activo',
      accessor: 'activo' as const,
      cell: (row: UserType) => (
        <Badge variant={row.activo ? 'success' : 'neutral'}>
          {row.activo ? 'Activo' : 'Inactivo'}
        </Badge>
      ),
    },
    {
      header: '',
      accessor: 'id' as const,
      cell: (row: UserType) => (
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
        title="Usuarios"
        subtitle="Gestiona los usuarios del sistema"
        action={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" />
            Nuevo Usuario
          </Button>
        }
      />

      <div className="bg-white rounded-xl border border-gray-200">
        <Table
          data={usuarios}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No hay usuarios registrados"
        />
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Editar Usuario' : 'Nuevo Usuario'}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button loading={createMutation.isPending || updateMutation.isPending} onClick={handleSubmit}>
              <Shield className="h-4 w-4" />
              {editingId ? 'Guardar Cambios' : 'Crear Usuario'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Nombre *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nombre completo" />
          <Input label="Email *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="correo@ejemplo.com" />
          <Input label={editingId ? 'Contraseña (dejar vacío para no cambiar)' : 'Contraseña *'} type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <Select
            label="Rol"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            options={[
              { value: 'cajero', label: 'Cajero' },
              { value: 'admin', label: 'Administrador' },
            ]}
          />
          <Checkbox
            label="Usuario activo"
            checked={form.activo}
            onChange={(e) => setForm({ ...form, activo: e.target.checked })}
          />
        </div>
      </Modal>

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Eliminar usuario"
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancelar</Button>
            <Button variant="danger" loading={deleteMutation.isPending} onClick={() => deleteTarget && deleteMutation.mutate(deleteTarget.id)}>
              Eliminar
            </Button>
          </>
        }
      >
        <p className="text-gray-600">
          ¿Estás seguro de eliminar a <strong>{deleteTarget?.name}</strong>?
        </p>
      </Modal>
    </div>
  );
}