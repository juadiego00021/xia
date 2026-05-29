<?php

namespace App\Services;

use App\Models\Inventario;
use App\Models\Producto;
use App\Models\Venta;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

class ReporteService
{
    public function __construct(
        private Venta $venta,
        private Inventario $inventario,
        private Producto $producto
    ) {}

    public function ventasDiarias(?string $fechaDesde = null, ?string $fechaHasta = null, ?int $almacenId = null): Collection
    {
        $query = $this->venta
            ->select(
                DB::raw('DATE(fecha) as dia'),
                DB::raw('COUNT(*) as total_ventas'),
                DB::raw('SUM(total) as total_monto')
            )
            ->groupBy(DB::raw('DATE(fecha)'));

        if ($fechaDesde) {
            $query->whereDate('fecha', '>=', $fechaDesde);
        }

        if ($fechaHasta) {
            $query->whereDate('fecha', '<=', $fechaHasta);
        }

        if ($almacenId) {
            $query->where('almacen_id', $almacenId);
        }

        return $query->orderBy('dia', 'desc')->get();
    }

    public function inventarioBajo(?int $almacenId = null): Collection
    {
        $query = $this->inventario->with(['producto', 'almacen'])
            ->whereNotNull('stock_minimo');

        if ($almacenId) {
            $query->where('almacen_id', $almacenId);
        }

        return $query->whereColumn('stock_actual', '<=', 'stock_minimo')->get();
    }

    public function cortesZ(?string $fecha = null, ?int $almacenId = null): Collection
    {
        $query = $this->venta
            ->select(
                'almacen_id',
                DB::raw('DATE(fecha) as dia'),
                DB::raw('COUNT(*) as total_operaciones'),
                DB::raw('SUM(subtotal) as subtotal_total'),
                DB::raw('SUM(impuesto_total) as impuesto_total'),
                DB::raw('SUM(total) as gran_total')
            )
            ->groupBy('almacen_id', DB::raw('DATE(fecha)'))
            ->with('almacen');

        if ($fecha) {
            $query->whereDate('fecha', $fecha);
        }

        if ($almacenId) {
            $query->where('almacen_id', $almacenId);
        }

        return $query->orderBy('dia', 'desc')->get();
    }
}
