'use client';

import { useQuery } from '@tanstack/react-query';
import { Package, ShoppingCart, AlertTriangle, Truck } from 'lucide-react';
import { getDashboardResumen } from '@/lib/api/services';
import type { DashboardResumen } from '@/types';
import { formatCurrency } from '@/lib/utils/format';
import { PageHeader, StatCard } from '@/components/ui/PageHeader';

export default function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-resumen'],
    queryFn: async () => {
      const res = await getDashboardResumen();
      return res.data;
    },
  });

  const stats = [
    {
      title: 'Productos',
      value: data?.productos_count ?? '-',
      icon: Package,
      color: 'bg-violet-50 text-violet-600',
    },
    {
      title: 'Ventas Hoy',
      value: data ? formatCurrency(data.ventas_hoy_total) : '-',
      subtitle: data ? `${data.ventas_hoy_count} transacciones` : undefined,
      icon: ShoppingCart,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Inventario Bajo',
      value: data?.inventario_bajo_count ?? '-',
      icon: AlertTriangle,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Cargas Pendientes',
      value: data?.cargas_pendientes_count ?? '-',
      icon: Truck,
      color: 'bg-rose-50 text-rose-600',
    },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => (
          <div key={stat.title} style={{ animationDelay: `${i * 75}ms` }} className="animate-slide-up">
            <StatCard
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
              color={stat.color}
              isLoading={isLoading}
            />
          </div>
        ))}
      </div>
    </div>
  );
}