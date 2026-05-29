<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ProductoResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'sku' => $this->sku,
            'codigo_barras' => $this->codigo_barras,
            'descripcion' => $this->descripcion,
            'precio_compra' => $this->precio_compra,
            'precio_venta' => $this->precio_venta,
            'stock_minimo' => $this->stock_minimo,
            'stock_maximo' => $this->stock_maximo,
            'iva' => $this->iva,
            'ieps' => $this->ieps,
            'activo' => $this->activo,
            'created_at' => $this->created_at,
            'marca' => $this->whenLoaded('marca', function () {
                return [
                    'id' => $this->marca->id,
                    'descripcion' => $this->marca->descripcion,
                ];
            }),
            'fabricante' => $this->whenLoaded('fabricante'),
            'segmento' => $this->whenLoaded('segmento'),
            'presentacion' => $this->whenLoaded('presentacion'),
            'unidad' => $this->whenLoaded('unidad'),
            'sub_unidad' => $this->whenLoaded('subUnidad'),
            'imagenes' => $this->whenLoaded('imagenes'),
            'precio_actual' => $this->whenLoaded('precios', function () {
                return $this->precios->sortByDesc('created_at')->first();
            }),
            'impuestos' => $this->whenLoaded('impuestos', function () {
                return $this->impuestos->map(function ($pi) {
                    return [
                        'id' => $pi->id,
                        'impuesto' => $pi->whenLoaded('impuesto'),
                    ];
                });
            }),
        ];
    }
}
