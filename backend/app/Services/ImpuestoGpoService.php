<?php

namespace App\Services;

use App\Models\Impuesto;
use App\Models\ImpuestoGpo;
use App\Models\ImpuestoGpoRel;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class ImpuestoGpoService
{
    public function __construct(
        private ImpuestoGpo $impuestoGpo,
        private Impuesto $impuesto,
        private ImpuestoGpoRel $impuestoGpoRel
    ) {}

    public function index(): Collection
    {
        return $this->impuestoGpo->with('impuestoGpoRels.impuesto')->get();
    }

    public function store(array $data): ImpuestoGpo
    {
        return $this->impuestoGpo->create($data);
    }

    public function show(int $id): ImpuestoGpo
    {
        $impuestoGpo = $this->impuestoGpo->with('impuestoGpoRels.impuesto')->find($id);

        if (!$impuestoGpo) {
            throw new ModelNotFoundException("ImpuestoGpo con ID {$id} no encontrado.");
        }

        return $impuestoGpo;
    }

    public function update(int $id, array $data): ImpuestoGpo
    {
        $impuestoGpo = $this->show($id);
        $impuestoGpo->update($data);

        return $impuestoGpo->fresh()->load('impuestoGpoRels.impuesto');
    }

    public function destroy(int $id): void
    {
        $impuestoGpo = $this->show($id);
        $impuestoGpo->delete();
    }

    public function attachImpuesto(int $impuestoGpoId, int $impuestoId): ImpuestoGpoRel
    {
        return DB::transaction(function () use ($impuestoGpoId, $impuestoId) {
            $gpo = $this->impuestoGpo->findOrFail($impuestoGpoId);
            $this->impuesto->findOrFail($impuestoId);

            $existing = $this->impuestoGpoRel
                ->where('impuesto_gpo_id', $impuestoGpoId)
                ->where('impuesto_id', $impuestoId)
                ->first();

            if ($existing) {
                return $existing;
            }

            return $this->impuestoGpoRel->create([
                'impuesto_gpo_id' => $impuestoGpoId,
                'impuesto_id'     => $impuestoId,
            ]);
        });
    }

    public function detachImpuesto(int $impuestoGpoId, int $impuestoId): void
    {
        DB::transaction(function () use ($impuestoGpoId, $impuestoId) {
            $rel = $this->impuestoGpoRel
                ->where('impuesto_gpo_id', $impuestoGpoId)
                ->where('impuesto_id', $impuestoId)
                ->first();

            if (!$rel) {
                throw new ModelNotFoundException(
                    "Relacion ImpuestoGpo-Impuesto no encontrada."
                );
            }

            $rel->delete();
        });
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
