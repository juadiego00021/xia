<?php

namespace App\Services;

use App\Models\Configuracion;
use Illuminate\Database\Eloquent\Collection;

class ConfiguracionService
{
    public function __construct(
        private Configuracion $configuracion
    ) {}

    public function getAll(): Collection
    {
        return $this->configuracion->all();
    }

    public function get(string $clave): ?Configuracion
    {
        return $this->configuracion->where('clave', $clave)->first();
    }

    public function set(string $clave, string $valor, ?string $descripcion = null): Configuracion
    {
        $config = $this->configuracion->where('clave', $clave)->first();

        if ($config) {
            $config->update([
                'valor'       => $valor,
                'descripcion' => $descripcion ?? $config->descripcion,
            ]);

            return $config->fresh();
        }

        return $this->configuracion->create([
            'clave'       => $clave,
            'valor'       => $valor,
            'descripcion' => $descripcion ?? '',
        ]);
    }
    public function all(): Collection { return $this->getAll(); }
    public function update(int $id, array $data) { return $this->set($data["clave"] ?? "", $data["valor"] ?? ""); }

    public function bulkUpdate(array $data): array
    {
        $result = [];
        foreach ($data as $clave => $valor) {
            if (!is_string($valor)) {
                $valor = json_encode($valor);
            }
            $result[$clave] = $this->set($clave, $valor);
        }
        return $result;
    }
}
