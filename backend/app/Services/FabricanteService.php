<?php

namespace App\Services;

use App\Models\Fabricante;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class FabricanteService
{
    public function __construct(
        private Fabricante $fabricante
    ) {}

    public function index(): Collection
    {
        return $this->fabricante->all();
    }

    public function store(array $data): Fabricante
    {
        return $this->fabricante->create($data);
    }

    public function show(int $id): Fabricante
    {
        $fabricante = $this->fabricante->find($id);

        if (!$fabricante) {
            throw new ModelNotFoundException("Fabricante con ID {$id} no encontrado.");
        }

        return $fabricante;
    }

    public function update(int $id, array $data): Fabricante
    {
        $fabricante = $this->show($id);
        $fabricante->update($data);

        return $fabricante->fresh();
    }

    public function destroy(int $id): void
    {
        $fabricante = $this->show($id);
        $fabricante->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
