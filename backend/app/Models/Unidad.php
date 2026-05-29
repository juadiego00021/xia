<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Unidad extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'unidades';

    protected $fillable = [
        'codigo',
        'descripcion',
        'abreviatura',
        'activo',
    ];

    public function productos()
    {
        return $this->hasMany(Producto::class);
    }

    public function subUnidades()
    {
        return $this->hasMany(SubUnidad::class);
    }
}
