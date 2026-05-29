<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProductoPrecio extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'producto_precios';

    protected $fillable = [
        'producto_id',
        'precio_compra',
        'precio_venta',
        'fecha_inicio',
        'fecha_fin',
    ];

    public function producto()
    {
        return $this->belongsTo(Producto::class);
    }
}
