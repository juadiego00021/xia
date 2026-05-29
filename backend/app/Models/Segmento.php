<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Segmento extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'segmentos';

    protected $fillable = [
        'codigo',
        'descripcion',
        'activo',
    ];

    public function productos()
    {
        return $this->hasMany(Producto::class);
    }
}
