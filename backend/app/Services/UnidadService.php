<?php

namespace App\Services;

use App\Models\Unidad;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class UnidadService
{
    public function __construct(
        private Unidad $unidad
    ) {}

    public function index(): Collection
    {
        return $this->unidad->all();
    }

    public function store(array $data): Unidad
    {
        return $this->unidad->create($data);
    }

    public function show(int $id): Unidad
    {
        $unidad = $this->unidad->find($id);

        if (!$unidad) {
            throw new ModelNotFoundException("Unidad con ID {$id} no encontrada.");
        }

        return $unidad;
    }

    public function update(int $id, array $data): Unidad
    {
        $unidad = $this->show($id);
        $unidad->update($data);

        return $unidad->fresh();
    }

    public function destroy(int $id): void
    {
        $unidad = $this->show($id);
        $unidad->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
