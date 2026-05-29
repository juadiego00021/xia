<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Impuesto extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'impuestos';

    protected $fillable = [
        'clave_sat',
        'descripcion',
        'tasa',
        'activo',
    ];

    public function impuestoGpoRels()
    {
        return $this->hasMany(ImpuestoGpoRel::class);
    }
}
