<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductoImpuesto extends Model
{
    use HasFactory;

    protected $table = 'producto_impuestos';

    protected $fillable = [
        'producto_id',
        'impuesto_id',
    ];

    public function producto()
    {
        return $this->belongsTo(Producto::class);
    }

    public function impuesto()
    {
        return $this->belongsTo(Impuesto::class);
    }
}
