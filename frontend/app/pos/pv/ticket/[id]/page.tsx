'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Printer, ArrowLeft, Store } from 'lucide-react';
import { getVenta } from '@/lib/api/services';
import Button from '@/components/ui/Button';

export default function TicketPage() {
  const router = useRouter();
  const params = useParams();
  const ventaId = Number(params.id);

  const { data, isLoading } = useQuery({
    queryKey: ['venta', ventaId],
    queryFn: async () => {
      const res = await getVenta(ventaId);
      return res.data;
    },
    enabled: !!ventaId,
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && data) {
      setTimeout(() => window.print(), 500);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Venta no encontrada
      </div>
    );
  }

  const venta = data;
  const detalles = venta.detalles ?? [];

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-4">
      <div className="w-full max-w-sm bg-white shadow-sm print:shadow-none print:max-w-full">
        {/* Ticket */}
        <div className="p-6">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Store className="h-6 w-6 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900">XIA POS</h1>
            </div>
            <p className="text-xs text-gray-500">Sistema de Punto de Venta</p>
            <p className="text-xs text-gray-500 mt-1">
              {new Date(venta.fecha).toLocaleDateString('es-MX', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>

          <div className="border-t border-dashed border-gray-300 pt-3 mb-3">
            <p className="text-xs text-gray-500">
              <span className="font-medium">Folio:</span> {venta.folio}
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-medium">Vendedor:</span> {venta.user?.name}
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-medium">Almacén:</span> {venta.almacen?.descripcion}
            </p>
            {venta.cliente && (
              <p className="text-xs text-gray-500">
                <span className="font-medium">Cliente:</span> {venta.cliente.nombre}
              </p>
            )}
          </div>

          {/* Productos */}
          <div className="border-t border-dashed border-gray-300 pt-3">
            <div className="space-y-2">
              {detalles.map((d) => (
                <div key={d.id} className="flex justify-between text-xs">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{d.producto?.descripcion}</p>
                    <p className="text-gray-500">
                      {d.cantidad} x ${Number(d.precio_unitario).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right font-medium text-gray-900">
                    ${Number(d.subtotal).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totales */}
          <div className="border-t border-dashed border-gray-300 pt-3 mt-3 space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Subtotal</span>
              <span>${Number(venta.subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>Impuestos</span>
              <span>${Number(venta.impuesto_total).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-gray-900 pt-1">
              <span>TOTAL</span>
              <span>${Number(venta.total).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-gray-500 pt-1">
              <span>Pago</span>
              <span className="uppercase">{venta.forma_pago}</span>
            </div>
          </div>

          <div className="border-t border-dashed border-gray-300 pt-3 mt-3 text-center">
            <p className="text-xs text-gray-500">¡Gracias por su compra!</p>
            <p className="text-[10px] text-gray-400 mt-1">Ticket #{venta.id}</p>
          </div>
        </div>

        {/* Botones (solo en pantalla, no al imprimir) */}
        <div className="p-4 border-t border-gray-200 flex gap-3 print:hidden">
          <Button variant="outline" onClick={() => router.push('/pos/pv')}>
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Reimprimir
          </Button>
        </div>
      </div>
    </div>
  );
}
