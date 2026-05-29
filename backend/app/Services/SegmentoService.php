<?php

namespace App\Services;

use App\Models\Segmento;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class SegmentoService
{
    public function __construct(
        private Segmento $segmento
    ) {}

    public function index(): Collection
    {
        return $this->segmento->all();
    }

    public function store(array $data): Segmento
    {
        return $this->segmento->create($data);
    }

    public function show(int $id): Segmento
    {
        $segmento = $this->segmento->find($id);

        if (!$segmento) {
            throw new ModelNotFoundException("Segmento con ID {$id} no encontrado.");
        }

        return $segmento;
    }

    public function update(int $id, array $data): Segmento
    {
        $segmento = $this->show($id);
        $segmento->update($data);

        return $segmento->fresh();
    }

    public function destroy(int $id): void
    {
        $segmento = $this->show($id);
        $segmento->delete();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
