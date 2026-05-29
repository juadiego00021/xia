<?php

namespace App\Http\Requests\Api;

use Illuminate\Foundation\Http\FormRequest;

class UpdateClienteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $id = $this->route('cliente');
        return [
            'codigo' => 'nullable|string|max:20|unique:clientes,codigo,' . $id,
            'nombre' => 'required|string|max:255',
            'rfc' => 'nullable|string|max:13',
            'email' => 'nullable|email|max:255',
            'telefono' => 'nullable|string|max:20',
            'direccion' => 'nullable|string|max:500',
        ];
    }
}
