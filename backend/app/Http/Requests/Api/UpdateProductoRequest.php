<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('producto');
        return [
            'sku' => 'required|string|max:50|unique:productos,sku,' . $id,
            'codigo_barras' => 'nullable|string|max:50|unique:productos,codigo_barras,' . $id,
            'descripcion' => 'required|string|max:255',
            'marca_id' => 'required|integer|exists:marcas,id',
            'fabricante_id' => 'required|integer|exists:fabricantes,id',
            'segmento_id' => 'required|integer|exists:segmentos,id',
            'presentacion_id' => 'required|integer|exists:presentaciones,id',
            'unidad_id' => 'required|integer|exists:unidades,id',
            'sub_unidad_id' => 'nullable|integer|exists:sub_unidades,id',
            'precio_compra' => 'required|numeric|min:0',
            'precio_venta' => 'required|numeric|min:0',
            'stock_minimo' => 'required|integer|min:0',
            'stock_maximo' => 'required|integer|min:0',
            'iva' => 'required|numeric|min:0|max:100',
            'ieps' => 'required|numeric|min:0|max:100',
            'activo' => 'boolean',
        ];
    }
}
