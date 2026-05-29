<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class UpdateMarcaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('marca');
        return [
            'codigo' => 'required|string|max:20|unique:marcas,codigo,' . $id,
            'descripcion' => 'required|string|max:150',
            'activo' => 'boolean',
        ];
    }
}
