<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class VentaResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'folio' => $this->folio,
            'subtotal' => $this->subtotal,
            'impuesto_total' => $this->impuesto_total,
            'total' => $this->total,
            'forma_pago' => $this->forma_pago,
            'estatus' => $this->estatus,
            'fecha' => $this->fecha,
            'cliente' => $this->whenLoaded('cliente'),
            'user' => $this->whenLoaded('user'),
            'almacen' => $this->whenLoaded('almacen'),
            'detalles' => $this->whenLoaded('detalles', function () {
                return $this->detalles->map(function ($detalle) {
                    return [
                        'id' => $detalle->id,
                        'producto_id' => $detalle->producto_id,
                        'cantidad' => $detalle->cantidad,
                        'precio_unitario' => $detalle->precio_unitario,
                        'impuesto' => $detalle->impuesto,
                        'subtotal' => $detalle->subtotal,
                        'producto' => $detalle->whenLoaded('producto'),
                    ];
                });
            }),
        ];
    }
}
