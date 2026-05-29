<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CargaResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'folio' => $this->folio,
            'estatus' => $this->estatus,
            'fecha' => $this->fecha,
            'created_at' => $this->created_at,
            'almacen' => $this->whenLoaded('almacen'),
            'user' => $this->whenLoaded('user', function () {
                return [
                    'id' => $this->user->id,
                    'name' => $this->user->name,
                ];
            }),
            'detalles' => $this->whenLoaded('detalles', function () {
                return $this->detalles->map(function ($detalle) {
                    return [
                        'id' => $detalle->id,
                        'producto_id' => $detalle->producto_id,
                        'cantidad' => $detalle->cantidad,
                        'costo_unitario' => $detalle->costo_unitario,
                        'producto' => $detalle->whenLoaded('producto', function () use ($detalle) {
                            return [
                                'id' => $detalle->producto->id,
                                'descripcion' => $detalle->producto->descripcion,
                            ];
                        }),
                    ];
                });
            }),
        ];
    }
}
