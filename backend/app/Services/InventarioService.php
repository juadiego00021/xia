<?php

namespace App\Services;

use App\Models\Inventario;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class InventarioService
{
    public function __construct(
        private Inventario $inventario
    ) {}

    public function getByAlmacen(int $almacenId): Collection
    {
        return $this->inventario->with('producto')
            ->where('almacen_id', $almacenId)
            ->get();
    }

    public function getByProducto(int $productoId): Collection
    {
        return $this->inventario->with('almacen')
            ->where('producto_id', $productoId)
            ->get();
    }

    public function ajustarStock(int $inventarioId, float $cantidad, string $operacion = 'aumentar'): Inventario
    {
        return DB::transaction(function () use ($inventarioId, $cantidad, $operacion) {
            $inventario = $this->inventario->find($inventarioId);

            if (!$inventario) {
                throw new ModelNotFoundException("Inventario con ID {$inventarioId} no encontrado.");
            }

            if ($operacion === 'aumentar') {
                $inventario->stock_actual += $cantidad;
            } elseif ($operacion === 'disminuir') {
                $inventario->stock_actual -= $cantidad;
            } else {
                throw new \InvalidArgumentException("Operacion invalida: {$operacion}. Usar 'aumentar' o 'disminuir'.");
            }

            $inventario->save();

            return $inventario->fresh()->load(['producto', 'almacen']);
        });
    }
    public function findByAlmacen(int $almacenId): Collection { return $this->getByAlmacen($almacenId); }
    public function find(int $id) { try { return AppModelsInventario::find($id); } catch (Exception $e) { return null; } }
    public function adjustStock(int $id, float $cantidad, string $tipo = "aumentar") { return $this->ajustarStock($id, $cantidad, $tipo); }
}
