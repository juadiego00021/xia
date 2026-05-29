'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { getProductos, searchProductoBySku, searchProductoByBarcode } from '@/lib/api/services';
import { useCart } from '@/hooks/useCart';
import type { Producto } from '@/types';
import Button from '@/components/ui/Button';
import SearchInput from '@/components/ui/SearchInput';

export default function PosPage() {
  const router = useRouter();
  const { items, addItem, removeItem, updateCantidad, subtotal, impuestoTotal, total } = useCart();
  const [search, setSearch] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');

  const { data } = useQuery({
    queryKey: ['productos-pos', search],
    queryFn: async () => {
      const params: Record<string, unknown> = { per_page: 50, activo: true };
      if (search) params.search = search;
      const res = await getProductos(params);
      return res.data ?? [];
    },
  });

  const productos: Producto[] = Array.isArray(data) ? data : [];

  const handleBarcodeSearch = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && barcodeInput.trim()) {
      const code = barcodeInput.trim();
      let found = false;

      try {
        const resSku = await searchProductoBySku(code);
        if (resSku.success) {
          addItem(resSku.data);
          found = true;
        }
      } catch {
      }

      if (!found) {
        try {
          const resBarcode = await searchProductoByBarcode(code);
          if (resBarcode.success) {
            addItem(resBarcode.data);
            found = true;
          }
        } catch {
        }
      }

      setBarcodeInput('');
    }
  };

  const filtered = search
    ? productos.filter(
        (p) =>
          p.sku?.toLowerCase().includes(search.toLowerCase()) ||
          p.descripcion?.toLowerCase().includes(search.toLowerCase())
      )
    : productos;

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-white">
          <SearchInput
            placeholder="Buscar por SKU o código de barras..."
            value={barcodeInput}
            onChange={(e) => {
              setBarcodeInput(e.target.value);
              setSearch(e.target.value);
            }}
            onKeyDown={handleBarcodeSearch}
            className="text-lg py-3"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filtered.map((producto) => (
              <button
                key={producto.id}
                onClick={() => addItem(producto)}
                className="bg-white border border-gray-200 rounded-xl p-4 text-left hover:border-primary-400 hover:shadow-sm transition-all duration-150 active:scale-[0.98]"
              >
                <p className="text-xs text-gray-400 mb-1">{producto.sku}</p>
                <p className="font-medium text-gray-900 text-sm line-clamp-2">
                  {producto.descripcion}
                </p>
                <p className="text-primary-600 font-bold mt-2 text-lg">
                  ${Number(producto.precio_venta).toFixed(2)}
                </p>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-400">
                No se encontraron productos
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-96 border-l border-gray-200 bg-white flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Carrito ({items.length})
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.map((item) => (
            <div
              key={item.producto.id}
              className="border border-gray-200 rounded-lg p-3"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {item.producto.descripcion}
                  </p>
                  <p className="text-xs text-gray-500">{item.producto.sku}</p>
                </div>
                <button
                  onClick={() => removeItem(item.producto.id)}
                  className="text-gray-300 hover:text-danger-500 transition-colors ml-2"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateCantidad(item.producto.id, item.cantidad - 1)
                    }
                    className="h-8 w-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-8 text-center font-medium text-sm">
                    {item.cantidad}
                  </span>
                  <button
                    onClick={() =>
                      updateCantidad(item.producto.id, item.cantidad + 1)
                    }
                    className="h-8 w-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <p className="font-bold text-gray-900">
                  ${Number(item.subtotal).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <ShoppingCart className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p>Agrega productos al carrito</p>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">IVA</span>
            <span className="text-gray-900">${impuestoTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
            <span>Total</span>
            <span className="text-primary-600">${total.toFixed(2)}</span>
          </div>

          <Button
            className="w-full mt-4"
            size="lg"
            disabled={items.length === 0}
            onClick={() => router.push('/pos/pv/checkout')}
          >
            Cobrar (${total.toFixed(2)})
          </Button>
        </div>
      </div>
    </div>
  );
}