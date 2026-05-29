<?php

namespace App\Services;

use App\Models\Producto;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class ProductoService
{
    private array $relations = [
        'marca',
        'fabricante',
        'segmento',
        'presentacion',
        'unidad',
        'subUnidad',
        'imagenes',
        'precios',
        'impuestos',
    ];

    public function __construct(
        private Producto $producto
    ) {}

    public function index(): Collection
    {
        return $this->producto->with($this->relations)->get();
    }

    public function store(array $data): Producto
    {
        return DB::transaction(function () use ($data) {
            return $this->producto->create($data)->load($this->relations);
        });
    }

    public function show(int $id): Producto
    {
        $producto = $this->producto->with($this->relations)->find($id);

        if (!$producto) {
            throw new ModelNotFoundException("Producto con ID {$id} no encontrado.");
        }

        return $producto;
    }

    public function update(int $id, array $data): Producto
    {
        return DB::transaction(function () use ($id, $data) {
            $producto = $this->show($id);
            $producto->update($data);

            return $producto->fresh()->load($this->relations);
        });
    }

    public function destroy(int $id): void
    {
        $producto = $this->show($id);
        $producto->delete();
    }

    public function searchBySku(string $sku): ?Producto
    {
        return $this->producto->with($this->relations)
            ->where('sku', $sku)
            ->first();
    }

    public function searchByBarcode(string $codigoBarras): ?Producto
    {
        return $this->producto->with($this->relations)
            ->where('codigo_barras', $codigoBarras)
            ->first();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data): Producto { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
    public function findBySku(string $sku): ?Producto { return $this->searchBySku($sku); }
    public function findByBarcode(string $codigoBarras): ?Producto { return $this->searchByBarcode($codigoBarras); }
}
