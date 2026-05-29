<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SubUnidad extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'sub_unidades';

    protected $fillable = [
        'codigo',
        'descripcion',
        'unidad_id',
        'factor_conversion',
        'activo',
    ];

    public function unidad()
    {
        return $this->belongsTo(Unidad::class);
    }
}
