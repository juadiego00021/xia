<?php

namespace App\Services;

use App\Models\Imagen;
use App\Models\Producto;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class ImagenService
{
    public function __construct(
        private Imagen $imagen,
        private Producto $producto
    ) {}

    public function store(int $productoId, array $imagenes): Collection
    {
        $producto = $this->producto->find($productoId);

        if (!$producto) {
            throw new ModelNotFoundException("Producto con ID {$productoId} no encontrado.");
        }

        return DB::transaction(function () use ($productoId, $imagenes) {
            $created = collect();

            foreach ($imagenes as $data) {
                $created->push(
                    $this->imagen->create([
                        'producto_id' => $productoId,
                        'url'         => $data['url'],
                        'orden'       => $data['orden'] ?? 0,
                        'activo'      => $data['activo'] ?? true,
                    ])
                );
            }

            return $created;
        });
    }

    public function destroy(int $id): void
    {
        $imagen = $this->imagen->find($id);

        if (!$imagen) {
            throw new ModelNotFoundException("Imagen con ID {$id} no encontrada.");
        }

        $imagen->delete();
    }
}
