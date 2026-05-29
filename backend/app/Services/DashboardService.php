<?php

namespace App\Services;

use App\Models\Carga;
use App\Models\Inventario;
use App\Models\Producto;
use App\Models\Venta;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    public function __construct(
        private Producto $producto,
        private Venta $venta,
        private Inventario $inventario,
        private Carga $carga
    ) {}

    public function resumen(): array
    {
        $productosCount = $this->producto->where('activo', true)->count();

        $ventasHoy = $this->venta->whereDate('fecha', today())->get();

        $ventasHoyCount = $ventasHoy->count();
        $ventasHoyTotal = $ventasHoy->sum('total');

        $inventarioBajoCount = $this->inventario
            ->whereNotNull('stock_minimo')
            ->whereColumn('stock_actual', '<=', 'stock_minimo')
            ->count();

        $cargasPendientesCount = $this->carga->where('estatus', 'PENDIENTE')->count();

        return [
            'productos_count'          => $productosCount,
            'ventas_hoy_count'         => $ventasHoyCount,
            'ventas_hoy_total'         => $ventasHoyTotal,
            'inventario_bajo_count'    => $inventarioBajoCount,
            'cargas_pendientes_count'  => $cargasPendientesCount,
        ];
    }
}
