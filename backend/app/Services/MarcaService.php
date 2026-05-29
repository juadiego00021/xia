<?php

namespace App\Services;

use App\Models\Marca;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class MarcaService
{
    public function __construct(
        private Marca $marca
    ) {}

    public function index(): Collection
    {
        return $this->marca->all();
    }

    public function store(array $data): Marca
    {
        return $this->marca->create($data);
    }

    public function show(int $id): Marca
    {
        $marca = $this->marca->find($id);

        if (!$marca) {
            throw new ModelNotFoundException("Marca con ID {$id} no encontrada.");
        }

        return $marca;
    }

    public function update(int $id, array $data): Marca
    {
        $marca = $this->show($id);
        $marca->update($data);

        return $marca->fresh();
    }

    public function destroy(int $id): void
    {
        $marca = $this->show($id);
        $marca->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
