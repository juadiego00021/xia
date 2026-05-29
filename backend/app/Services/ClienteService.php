<?php

namespace App\Services;

use App\Models\Cliente;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class ClienteService
{
    public function __construct(
        private Cliente $cliente
    ) {}

    public function index(): Collection
    {
        return $this->cliente->all();
    }

    public function store(array $data): Cliente
    {
        if (empty($data['codigo'])) {
            $ultimo = $this->cliente->withTrashed()->orderBy('id', 'desc')->first();
            $siguiente = ($ultimo ? $ultimo->id : 0) + 1;
            $data['codigo'] = 'CLI-' . str_pad((string) $siguiente, 5, '0', STR_PAD_LEFT);
        }
        return $this->cliente->create($data);
    }

    public function show(int $id): Cliente
    {
        $cliente = $this->cliente->find($id);

        if (!$cliente) {
            throw new ModelNotFoundException("Cliente con ID {$id} no encontrado.");
        }

        return $cliente;
    }

    public function update(int $id, array $data): Cliente
    {
        $cliente = $this->show($id);
        $cliente->update($data);

        return $cliente->fresh();
    }

    public function destroy(int $id): void
    {
        $cliente = $this->show($id);
        $cliente->delete();
    }

    public function searchByRfc(string $rfc): Collection
    {
        return $this->cliente->where('rfc', 'LIKE', "%{$rfc}%")->get();
    }

    public function findByRfc(string $rfc): ?Cliente
    {
        return $this->cliente->where('rfc', $rfc)->first();
    }
    public function all(): Collection { return $this->index(); }
    public function create(array $data) { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (Exception $e) { return null; } }
    public function delete(int $id): bool { try { $this->destroy($id); return true; } catch (Exception $e) { return false; } }
}
