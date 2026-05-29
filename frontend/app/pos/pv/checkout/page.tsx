'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle, Printer } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { createVenta, searchClienteByRfc } from '@/lib/api/services';
import type { FormaPago, Cliente } from '@/types';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Alert from '@/components/ui/Alert';

const FORMAS_PAGO: { value: FormaPago; label: string }[] = [
  { value: 'EFECTIVO', label: 'Efectivo' },
  { value: 'TARJETA', label: 'Tarjeta' },
  { value: 'TRANSFERENCIA', label: 'Transferencia' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, subtotal, impuestoTotal, total, clearCart } = useCart();
  const [formaPago, setFormaPago] = useState<FormaPago>('EFECTIVO');
  const [rfcSearch, setRfcSearch] = useState('');
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [rfcError, setRfcError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [ventaId, setVentaId] = useState<number | null>(null);
  const [ventaError, setVentaError] = useState('');
  const [efectivoRecibido, setEfectivoRecibido] = useState('');

  const ventaMutation = useMutation({
    mutationFn: () =>
      createVenta({
        cliente_id: cliente?.id ?? undefined,
        forma_pago: formaPago,
        detalles: items.map((item) => ({
          producto_id: Number(item.producto.id),
          cantidad: Number(item.cantidad),
          precio_unitario: Number(item.precio_unitario),
          impuesto: Number(item.impuesto),
          subtotal: Number(item.subtotal),
        })),
        subtotal: Number(subtotal),
        impuesto_total: Number(impuestoTotal),
        total: Number(total),
      }),
    onSuccess: (res) => {
      if (res.success) {
        setVentaError('');
        setVentaId(res.data.id);
        setShowSuccess(true);
      } else {
        setVentaError(res.message || 'Error al registrar la venta');
      }
    },
    onError: (err: Error) => {
      setVentaError(err.message || 'Error de conexión al registrar la venta');
    },
  });

  const handleRfcSearch = async () => {
    setRfcError('');
    if (!rfcSearch.trim()) return;
    try {
      const res = await searchClienteByRfc(rfcSearch.trim());
      if (res.success) {
        setCliente(res.data);
      }
    } catch {
      setRfcError('Cliente no encontrado');
      setCliente(null);
    }
  };

  const handleCompleteSale = () => {
    setVentaError('');
    if (items.length === 0) {
      setVentaError('El carrito está vacío');
      return;
    }
    if (formaPago === 'EFECTIVO' && Number(efectivoRecibido) < Number(total)) {
      setVentaError('El efectivo recibido es menor al total de la venta');
      return;
    }
    ventaMutation.mutate();
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    clearCart();
    router.push('/pos/pv');
  };

  const handlePrint = () => {
    if (ventaId) {
      router.push(`/pos/pv/ticket/${ventaId}`);
    }
    handleCloseSuccess();
  };

  if (items.length === 0 && !showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400">
        <p className="text-lg">El carrito está vacío</p>
        <button
          onClick={() => router.push('/pos/pv')}
          className="mt-4 text-primary-600 hover:text-primary-700 flex items-center gap-1"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al punto de venta
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <div className="flex-1 p-6 overflow-y-auto">
        <button
          onClick={() => router.push('/pos/pv')}
          className="flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>

        {ventaError && (
          <Alert variant="danger" onClose={() => setVentaError('')} className="mb-4">
            {ventaError}
          </Alert>
        )}

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Resumen del Carrito
          </h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.producto.id}
                className="flex items-center justify-between py-2 border-b border-gray-100"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {item.producto.descripcion}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.cantidad} x ${Number(item.precio_unitario).toFixed(2)}
                  </p>
                </div>
                <p className="font-medium">${Number(item.subtotal).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>${Number(subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>IVA</span>
              <span>${Number(impuestoTotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t border-gray-200 pt-3">
              <span>Total</span>
              <span className="text-primary-600">${Number(total).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Cliente</h2>
          <div className="flex gap-2">
            <Input
              placeholder="Buscar por RFC..."
              value={rfcSearch}
              onChange={(e) => setRfcSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleRfcSearch()}
              className="flex-1"
            />
            <Button variant="outline" onClick={handleRfcSearch}>
              Buscar
            </Button>
          </div>
          {rfcError && <p className="text-danger-500 text-sm mt-1">{rfcError}</p>}
          {cliente && (
            <div className="mt-3 p-3 bg-primary-50 rounded-lg">
              <p className="font-medium text-gray-900">{cliente.nombre}</p>
              <p className="text-sm text-gray-500">RFC: {cliente.rfc}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Método de Pago
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {FORMAS_PAGO.map((fp) => (
              <button
                key={fp.value}
                onClick={() => setFormaPago(fp.value)}
                className={`p-3 rounded-lg border-2 text-sm font-medium transition-all duration-150 ${
                  formaPago === fp.value
                    ? 'border-primary-600 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-600'
                }`}
              >
                {fp.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-80 border-l border-gray-200 bg-white p-6 flex flex-col">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Confirmar Venta
          </h3>
          <p className="text-sm text-gray-500 mb-2">
            Vendedor: {user?.name ?? '-'}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Cliente: {cliente?.nombre ?? 'Público General'}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Pago: {FORMAS_PAGO.find((f) => f.value === formaPago)?.label}
          </p>
          <p className="text-3xl font-bold text-gray-900 mt-4">
            ${Number(total).toFixed(2)}
          </p>

          {formaPago === 'EFECTIVO' && (
            <div className="mt-4 space-y-2">
              <label className="text-sm text-gray-600 font-medium">Efectivo recibido</label>
              <Input
                type="number"
                step="0.01"
                min={0}
                value={efectivoRecibido}
                onChange={(e) => setEfectivoRecibido(e.target.value)}
                placeholder="0.00"
              />
              {Number(efectivoRecibido) > 0 && Number(efectivoRecibido) >= Number(total) && (
                <p className="text-sm font-medium text-success-600">
                  Cambio: ${Number(Number(efectivoRecibido) - Number(total)).toFixed(2)}
                </p>
              )}
              {Number(efectivoRecibido) > 0 && Number(efectivoRecibido) < Number(total) && (
                <p className="text-sm font-medium text-danger-600">
                  Faltan: ${Number(Number(total) - Number(efectivoRecibido)).toFixed(2)}
                </p>
              )}
            </div>
          )}
        </div>

        <Button
          size="lg"
          className="w-full"
          onClick={handleCompleteSale}
          loading={ventaMutation.isPending}
          disabled={ventaMutation.isPending || (formaPago === 'EFECTIVO' && Number(efectivoRecibido) < Number(total))}
        >
          Completar Venta
        </Button>
      </div>

      <Modal
        open={showSuccess}
        onClose={handleCloseSuccess}
        title="Venta Completada"
        size="sm"
      >
        <div className="text-center py-4">
          <CheckCircle className="h-16 w-16 text-success-500 mx-auto mb-4" />
          <p className="text-lg font-semibold text-gray-900">Venta exitosa</p>
          <p className="text-gray-500 mt-1">
            Total: ${Number(total).toFixed(2)}
          </p>
          {ventaId && (
            <p className="text-sm text-gray-400 mt-1">
              Ticket #{ventaId}
            </p>
          )}
          <div className="flex flex-col gap-2 mt-6">
            <Button onClick={handlePrint} variant="outline">
              <Printer className="h-4 w-4" />
              Imprimir Ticket
            </Button>
            <Button onClick={handleCloseSuccess} variant="ghost">
              Finalizar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}