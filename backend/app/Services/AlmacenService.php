<?php

namespace App\Services;

use App\Models\Almacen;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class AlmacenService
{
    public function __construct(
        private Almacen $almacen
    ) {}

    public function index(): Collection
    {
        return $this->almacen->all();
    }

    public function store(array $data): Almacen
    {
        return $this->almacen->create($data);
    }

    public function show(int $id): Almacen
    {
        $almacen = $this->almacen->find($id);

        if (!$almacen) {
            throw new ModelNotFoundException("Almacen con ID {$id} no encontrado.");
        }

        return $almacen;
    }

    public function update(int $id, array $data): Almacen
    {
        $almacen = $this->show($id);
        $almacen->update($data);

        return $almacen->fresh();
    }

    public function destroy(int $id): void
    {
        $almacen = $this->show($id);
        $almacen->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
