'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import type { CartItem, Producto } from '@/types';

const STORAGE_KEY = 'xia_cart';

function loadCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  // Sync to localStorage whenever items change
  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addItem = useCallback((producto: Producto, cantidad: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.producto.id === producto.id);
      if (existing) {
        return prev.map((item) =>
          item.producto.id === producto.id
            ? {
                ...item,
                cantidad: item.cantidad + cantidad,
                subtotal: (item.cantidad + cantidad) * item.precio_unitario,
                impuesto: (item.cantidad + cantidad) * item.precio_unitario * (Number(item.producto.iva) / 100),
              }
            : item
        );
      }
      const precio = Number(producto.precio_venta);
      return [
        ...prev,
        {
          producto,
          cantidad,
          precio_unitario: precio,
          subtotal: cantidad * precio,
          impuesto: cantidad * precio * (Number(producto.iva) / 100),
        },
      ];
    });
  }, []);

  const removeItem = useCallback((productoId: number) => {
    setItems((prev) => prev.filter((item) => item.producto.id !== productoId));
  }, []);

  const updateCantidad = useCallback((productoId: number, cantidad: number) => {
    if (cantidad <= 0) {
      setItems((prev) => prev.filter((item) => item.producto.id !== productoId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.producto.id === productoId
          ? {
              ...item,
              cantidad,
              subtotal: cantidad * item.precio_unitario,
              impuesto: cantidad * item.precio_unitario * (Number(item.producto.iva) / 100),
            }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    saveCart([]);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.subtotal), 0),
    [items]
  );

  const impuestoTotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.impuesto), 0),
    [items]
  );

  const total = useMemo(() => subtotal + impuestoTotal, [subtotal, impuestoTotal]);

  return {
    items,
    addItem,
    removeItem,
    updateCantidad,
    clearCart,
    subtotal,
    impuestoTotal,
    total,
  };
}
