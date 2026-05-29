<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CargaDetalle extends Model
{
    use HasFactory;

    protected $table = 'carga_detalles';

    protected $fillable = [
        'carga_id',
        'producto_id',
        'cantidad',
        'costo_unitario',
    ];

    public function carga()
    {
        return $this->belongsTo(Carga::class);
    }

    public function producto()
    {
        return $this->belongsTo(Producto::class);
    }
}
