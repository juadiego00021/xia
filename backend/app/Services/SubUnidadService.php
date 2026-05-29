<?php

namespace App\Services;

use App\Models\SubUnidad;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class SubUnidadService
{
    public function __construct(
        private SubUnidad $subUnidad
    ) {}

    public function index(): Collection
    {
        return $this->subUnidad->with('unidad')->get();
    }

    public function store(array $data): SubUnidad
    {
        return $this->subUnidad->create($data);
    }

    public function show(int $id): SubUnidad
    {
        $subUnidad = $this->subUnidad->with('unidad')->find($id);

        if (!$subUnidad) {
            throw new ModelNotFoundException("SubUnidad con ID {$id} no encontrada.");
        }

        return $subUnidad;
    }

    public function update(int $id, array $data): SubUnidad
    {
        $subUnidad = $this->show($id);
        $subUnidad->update($data);

        return $subUnidad->fresh()->load('unidad');
    }

    public function destroy(int $id): void
    {
        $subUnidad = $this->show($id);
        $subUnidad->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
