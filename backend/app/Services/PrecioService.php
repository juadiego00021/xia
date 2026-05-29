<?php

namespace App\Services;

use App\Models\ProductoPrecio;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class PrecioService
{
    public function __construct(
        private ProductoPrecio $precio
    ) {}

    public function index(): Collection
    {
        return $this->precio->with('producto')->get();
    }

    public function store(array $data): ProductoPrecio
    {
        return DB::transaction(function () use ($data) {
            return $this->precio->create($data)->load('producto');
        });
    }

    public function show(int $id): ProductoPrecio
    {
        $precio = $this->precio->with('producto')->find($id);

        if (!$precio) {
            throw new ModelNotFoundException("Precio con ID {$id} no encontrado.");
        }

        return $precio;
    }

    public function update(int $id, array $data): ProductoPrecio
    {
        return DB::transaction(function () use ($id, $data) {
            $precio = $this->show($id);
            $precio->update($data);

            return $precio->fresh()->load('producto');
        });
    }

    public function destroy(int $id): void
    {
        $precio = $this->show($id);
        $precio->delete();
    }

    public function getHistorialByProducto(int $productoId): Collection
    {
        return $this->precio->with('producto')
            ->where('producto_id', $productoId)
            ->orderBy('fecha_inicio', 'desc')
            ->get();
    }
}
