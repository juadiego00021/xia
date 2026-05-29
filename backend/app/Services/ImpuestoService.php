<?php

namespace App\Services;

use App\Models\Impuesto;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class ImpuestoService
{
    public function __construct(
        private Impuesto $impuesto
    ) {}

    public function index(): Collection
    {
        return $this->impuesto->all();
    }

    public function store(array $data): Impuesto
    {
        return $this->impuesto->create($data);
    }

    public function show(int $id): Impuesto
    {
        $impuesto = $this->impuesto->find($id);

        if (!$impuesto) {
            throw new ModelNotFoundException("Impuesto con ID {$id} no encontrado.");
        }

        return $impuesto;
    }

    public function update(int $id, array $data): Impuesto
    {
        $impuesto = $this->show($id);
        $impuesto->update($data);

        return $impuesto->fresh();
    }

    public function destroy(int $id): void
    {
        $impuesto = $this->show($id);
        $impuesto->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
