<?php

namespace App\Services;

use App\Enums\EstatusCarga;
use App\Models\Carga;
use App\Models\CargaDetalle;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\DB;

class CargaService
{
    public function __construct(
        private Carga $carga,
        private CargaDetalle $cargaDetalle
    ) {}

    public function index(): Collection
    {
        return $this->carga->with(['almacen', 'user', 'detalles.producto'])->get();
    }

    public function store(array $data): Carga
    {
        return DB::transaction(function () use ($data) {
            $detalles = $data['detalles'] ?? [];
            unset($data['detalles']);

            $carga = $this->carga->create($data);

            foreach ($detalles as $detalle) {
                $this->cargaDetalle->create([
                    'carga_id'       => $carga->id,
                    'producto_id'    => $detalle['producto_id'],
                    'cantidad'       => $detalle['cantidad'],
                    'costo_unitario' => $detalle['costo_unitario'] ?? 0,
                ]);
            }

            return $carga->load(['almacen', 'user', 'detalles.producto']);
        });
    }

    public function show(int $id): Carga
    {
        $carga = $this->carga->with(['almacen', 'user', 'detalles.producto'])->find($id);

        if (!$carga) {
            throw new ModelNotFoundException("Carga con ID {$id} no encontrada.");
        }

        return $carga;
    }

    public function update(int $id, array $data): Carga
    {
        return DB::transaction(function () use ($id, $data) {
            $carga = $this->show($id);
            $carga->update($data);

            return $carga->fresh()->load(['almacen', 'user', 'detalles.producto']);
        });
    }

    public function destroy(int $id): void
    {
        $carga = $this->show($id);
        $carga->delete();
    }

    public function updateStatus(int $id, string $nuevoEstatus): Carga
    {
        return DB::transaction(function () use ($id, $nuevoEstatus) {
            $carga = $this->show($id);

            $estatusActual = EstatusCarga::from($carga->estatus);
            $nuevo = EstatusCarga::from($nuevoEstatus);

            $this->validateTransition($estatusActual, $nuevo);

            $carga->update(['estatus' => $nuevo->value]);

            return $carga->fresh()->load(['almacen', 'user', 'detalles.producto']);
        });
    }

    private function validateTransition(EstatusCarga $actual, EstatusCarga $nuevo): void
    {
        $validTransitions = [
            EstatusCarga::PENDIENTE->value => [
                EstatusCarga::EN_PROCESO->value,
                EstatusCarga::CANCELADA->value,
            ],
            EstatusCarga::EN_PROCESO->value => [
                EstatusCarga::COMPLETADA->value,
                EstatusCarga::CANCELADA->value,
            ],
        ];

        $allowed = $validTransitions[$actual->value] ?? [];

        if (!in_array($nuevo->value, $allowed, true)) {
            throw new \InvalidArgumentException(
                "Transicion de estatus no valida: de {$actual->value} a {$nuevo->value}."
            );
        }
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
