<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class StoreProductoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'sku' => 'required|string|max:50|unique:productos',
            'codigo_barras' => 'nullable|string|max:50',
            'descripcion' => 'required|string|max:255',
            'marca_id' => 'required|exists:marcas,id',
            'fabricante_id' => 'required|exists:fabricantes,id',
            'segmento_id' => 'required|exists:segmentos,id',
            'presentacion_id' => 'required|exists:presentaciones,id',
            'unidad_id' => 'required|exists:unidades,id',
            'sub_unidad_id' => 'nullable|exists:sub_unidades,id',
            'precio_compra' => 'required|numeric|min:0',
            'precio_venta' => 'required|numeric|min:0',
            'stock_minimo' => 'numeric|min:0',
            'stock_maximo' => 'numeric|min:0',
            'iva' => 'numeric|min:0',
            'ieps' => 'numeric|min:0',
            'activo' => 'boolean',
        ];
    }
}
