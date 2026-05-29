'use client';

import { useRouter } from 'next/navigation';

export default function PosLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="bg-primary-600 text-white px-6 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold">XIA POS</h1>
          <span className="text-primary-200 text-sm">Punto de Venta</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/pos/clientes')}
            className="text-sm text-primary-100 hover:text-white transition-colors"
          >
            Clientes
          </button>
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="text-sm text-primary-100 hover:text-white transition-colors"
          >
            Admin
          </button>
        </div>
      </header>
      <main className="flex-1 overflow-hidden">{children}</main>
    </div>
  );
}
