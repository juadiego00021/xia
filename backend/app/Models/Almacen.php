<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Almacen extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'almacenes';

    protected $fillable = [
        'codigo',
        'descripcion',
        'direccion',
        'tipo',
        'activo',
    ];

    public function userAlmacenes()
    {
        return $this->hasMany(UserAlmacen::class);
    }

    public function cargas()
    {
        return $this->hasMany(Carga::class);
    }

    public function inventarios()
    {
        return $this->hasMany(Inventario::class);
    }
}
