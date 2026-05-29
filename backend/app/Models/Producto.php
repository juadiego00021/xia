<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Producto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'productos';

    protected $fillable = [
        'sku',
        'codigo_barras',
        'descripcion',
        'marca_id',
        'fabricante_id',
        'segmento_id',
        'presentacion_id',
        'unidad_id',
        'sub_unidad_id',
        'precio_compra',
        'precio_venta',
        'stock_minimo',
        'stock_maximo',
        'activo',
        'iva',
        'ieps',
    ];

    public function marca()
    {
        return $this->belongsTo(Marca::class);
    }

    public function fabricante()
    {
        return $this->belongsTo(Fabricante::class);
    }

    public function segmento()
    {
        return $this->belongsTo(Segmento::class);
    }

    public function presentacion()
    {
        return $this->belongsTo(Presentacion::class);
    }

    public function unidad()
    {
        return $this->belongsTo(Unidad::class);
    }

    public function subUnidad()
    {
        return $this->belongsTo(SubUnidad::class);
    }

    public function imagenes()
    {
        return $this->hasMany(Imagen::class);
    }

    public function precios()
    {
        return $this->hasMany(ProductoPrecio::class);
    }

    public function impuestos()
    {
        return $this->hasMany(ProductoImpuesto::class);
    }
}
