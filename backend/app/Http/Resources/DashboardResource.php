<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class DashboardResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'productos_count' => $this->productos_count,
            'ventas_hoy_count' => $this->ventas_hoy_count,
            'ventas_hoy_total' => $this->ventas_hoy_total,
            'inventario_bajo_count' => $this->inventario_bajo_count,
            'cargas_pendientes_count' => $this->cargas_pendientes_count,
        ];
    }
}
