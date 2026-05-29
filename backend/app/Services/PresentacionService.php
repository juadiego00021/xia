<?php

namespace App\Services;

use App\Models\Presentacion;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class PresentacionService
{
    public function __construct(
        private Presentacion $presentacion
    ) {}

    public function index(): Collection
    {
        return $this->presentacion->all();
    }

    public function store(array $data): Presentacion
    {
        return $this->presentacion->create($data);
    }

    public function show(int $id): Presentacion
    {
        $presentacion = $this->presentacion->find($id);

        if (!$presentacion) {
            throw new ModelNotFoundException("Presentacion con ID {$id} no encontrada.");
        }

        return $presentacion;
    }

    public function update(int $id, array $data): Presentacion
    {
        $presentacion = $this->show($id);
        $presentacion->update($data);

        return $presentacion->fresh();
    }

    public function destroy(int $id): void
    {
        $presentacion = $this->show($id);
        $presentacion->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
