'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Printer, Calendar, TrendingUp, Receipt, DollarSign, Package, AlertTriangle, FileDown } from 'lucide-react';
import { getReporteVentasDiarias, getReporteInventarioBajo, getReporteCortesZ } from '@/lib/api/services';
import type { Inventario } from '@/types';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Tabs from '@/components/ui/Tabs';
import { formatCurrency } from '@/lib/utils/format';
import { PageHeader, StatCard } from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { generateVentasDiariasPdf, generateInventarioBajoPdf, generateCortesZPdf } from '@/lib/utils/pdf';

type Tab = 'ventas' | 'inventario' | 'cortes';

export default function ReportesPage() {
  const [activeTab, setActiveTab] = useState<Tab>('ventas');

  const tabs: { key: string; label: string }[] = [
    { key: 'ventas', label: 'Ventas Diarias' },
    { key: 'inventario', label: 'Inventario Bajo' },
    { key: 'cortes', label: 'Cortes Z' },
  ];

  return (
    <div>
      <PageHeader title="Reportes" />

      <Tabs tabs={tabs} activeKey={activeTab} onChange={(key) => setActiveTab(key as Tab)} className="mb-6" />

      {activeTab === 'ventas' && <VentasDiariasTab />}
      {activeTab === 'inventario' && <InventarioBajoTab />}
      {activeTab === 'cortes' && <CortesZTab />}
    </div>
  );
}

interface VentaDiaRaw {
  dia: string;
  total_ventas: number | string;
  total_monto: number | string;
}

function VentasDiariasTab() {
  const { data, isLoading } = useQuery({
    queryKey: ['reportes-ventas-diarias'],
    queryFn: async () => {
      const res = await getReporteVentasDiarias();
      return res.data as VentaDiaRaw[];
    },
  });

  const chartData = (Array.isArray(data) ? data : []).map((v) => ({
    fecha: v.dia,
    total: Number(v.total_monto),
    transacciones: Number(v.total_ventas),
  }));

  const totalMonto = chartData.reduce((sum, v) => sum + v.total, 0);
  const totalTrans = chartData.reduce((sum, v) => sum + v.transacciones, 0);

  const handlePdf = () => {
    generateVentasDiariasPdf(chartData, totalMonto, totalTrans);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="stat-card animate-pulse"><div className="flex items-center justify-between"><div className="space-y-2 flex-1"><div className="h-3 bg-gray-100 rounded-lg w-20" /><div className="h-7 bg-gray-100 rounded-lg w-16" /></div><div className="h-12 w-12 bg-gray-100 rounded-xl" /></div></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button variant="outline" onClick={handlePdf}>
          <FileDown className="h-4 w-4" />
          Exportar PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard title="Total Ventas" value={formatCurrency(totalMonto)} icon={TrendingUp} color="bg-violet-50 text-violet-600" />
        <StatCard title="Transacciones" value={totalTrans} icon={Receipt} color="bg-gray-50 text-gray-600" />
        <StatCard title="Promedio por Venta" value={totalTrans > 0 ? formatCurrency(totalMonto / totalTrans) : '$0.00'} icon={DollarSign} color="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="table-container p-6">
        <h2 className="text-lg font-bold tracking-tight text-gray-900 mb-4">Ventas por Día</h2>
        {chartData.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No hay datos de ventas registradas</p>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="fecha" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
              <Tooltip formatter={(value: number) => formatCurrency(value)} labelFormatter={(label: string) => `Fecha: ${label}`} />
              <Bar dataKey="total" fill="url(#barGradient)" radius={[6, 6, 0, 0]} name="Total" />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {chartData.length > 0 && (
        <div className="table-container">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Transacciones</th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Monto Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {chartData.map((row) => (
                <tr key={row.fecha} className="hover:bg-gray-50/60 transition-colors">
                  <td className="px-6 py-3 text-gray-900">{new Date(row.fecha).toLocaleDateString('es-MX')}</td>
                  <td className="px-6 py-3 text-right text-gray-900">{row.transacciones}</td>
                  <td className="px-6 py-3 text-right font-bold text-gray-900">{formatCurrency(row.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function InventarioBajoTab() {
  const { data, isLoading } = useQuery({
    queryKey: ['reportes-inventario-bajo'],
    queryFn: async () => {
      const res = await getReporteInventarioBajo();
      return res.data ?? [];
    },
  });

  const items: Inventario[] = Array.isArray(data) ? data : [];

  const handlePdf = () => {
    const pdfData = items.map((row) => ({
      producto: row.producto?.descripcion ?? '-',
      sku: row.producto?.sku ?? '-',
      almacen: row.almacen?.descripcion ?? '-',
      stock_actual: Number(row.stock_actual),
      stock_minimo: Number(row.stock_minimo),
    }));
    generateInventarioBajoPdf(pdfData);
  };

  const columns = [
    {
      header: 'Producto',
      accessor: 'producto' as const,
      cell: (row: Inventario) => (
        <div>
          <p className="font-medium">{row.producto?.descripcion}</p>
          <p className="text-xs text-gray-400">{row.producto?.sku}</p>
        </div>
      ),
    },
    {
      header: 'Almacén',
      accessor: 'almacen' as const,
      cell: (row: Inventario) => row.almacen?.descripcion ?? '-',
    },
    {
      header: 'Stock Actual',
      accessor: 'stock_actual' as const,
      cell: (row: Inventario) => (
        <span className="font-bold text-red-600">{Number(row.stock_actual)}</span>
      ),
    },
    {
      header: 'Stock Mínimo',
      accessor: 'stock_minimo' as const,
      cell: (row: Inventario) => Number(row.stock_minimo),
    },
    {
      header: 'Estado',
      accessor: 'id' as const,
      cell: () => (
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <Badge variant="danger">Crítico</Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">Productos cuyo stock actual es menor o igual al stock mínimo configurado</p>
        </div>
        <Button variant="outline" onClick={handlePdf}>
          <FileDown className="h-4 w-4" />
          Exportar PDF
        </Button>
      </div>

      <div className="table-container">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-bold tracking-tight text-gray-900">Productos con Inventario Bajo</h2>
          </div>
        </div>
        <Table
          data={items}
          columns={columns}
          isLoading={isLoading}
          emptyMessage="No hay productos con inventario bajo. Todo el stock está en niveles normales."
        />
      </div>
    </div>
  );
}

interface CorteZRaw {
  almacen_id: number;
  dia: string;
  total_operaciones: number | string;
  subtotal_total: number | string;
  impuesto_total: number | string;
  gran_total: number | string;
  almacen?: { descripcion: string };
}

function CortesZTab() {
  const { data, isLoading } = useQuery({
    queryKey: ['reportes-cortes-z'],
    queryFn: async () => {
      const res = await getReporteCortesZ();
      return res.data as CorteZRaw[];
    },
  });

  const cortes = (Array.isArray(data) ? data : []).map((c) => ({
    almacen: c.almacen?.descripcion ?? `Almacén #${c.almacen_id}`,
    fecha: c.dia,
    total_ventas: Number(c.gran_total),
    subtotal: Number(c.subtotal_total),
    impuestos: Number(c.impuesto_total),
    total_transacciones: Number(c.total_operaciones),
  }));

  const handlePdf = () => {
    generateCortesZPdf(cortes);
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="stat-card animate-pulse"><div className="flex items-center justify-between"><div className="space-y-2 flex-1"><div className="h-3 bg-gray-100 rounded-lg w-20" /><div className="h-7 bg-gray-100 rounded-lg w-16" /></div><div className="h-12 w-12 bg-gray-100 rounded-xl" /></div></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button variant="outline" onClick={handlePdf}>
          <FileDown className="h-4 w-4" />
          Exportar PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <StatCard title="Total Ventas" value={formatCurrency(cortes.reduce((s, c) => s + c.total_ventas, 0))} icon={TrendingUp} color="bg-violet-50 text-violet-600" />
        <StatCard title="Transacciones Totales" value={cortes.reduce((s, c) => s + c.total_transacciones, 0)} icon={Receipt} color="bg-gray-50 text-gray-600" />
        <StatCard title="Total Impuestos" value={formatCurrency(cortes.reduce((s, c) => s + c.impuestos, 0))} icon={DollarSign} color="bg-emerald-50 text-emerald-600" />
      </div>

      <div className="table-container">
        <div className="p-4 border-b border-gray-100">
          <h2 className="text-lg font-bold tracking-tight text-gray-900">Cortes Z por Día</h2>
        </div>
        {cortes.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No hay cortes disponibles</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Almacén</th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Transacciones</th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Subtotal</th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Impuestos</th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {cortes.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/60 transition-colors">
                  <td className="px-6 py-3 text-gray-900 font-medium">{row.almacen}</td>
                  <td className="px-6 py-3 text-gray-400">{new Date(row.fecha).toLocaleDateString('es-MX')}</td>
                  <td className="px-6 py-3 text-right text-gray-900">{row.total_transacciones}</td>
                  <td className="px-6 py-3 text-right text-gray-900">{formatCurrency(row.subtotal)}</td>
                  <td className="px-6 py-3 text-right text-gray-900">{formatCurrency(row.impuestos)}</td>
                  <td className="px-6 py-3 text-right font-bold text-[hsl(var(--primary))]">{formatCurrency(row.total_ventas)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}