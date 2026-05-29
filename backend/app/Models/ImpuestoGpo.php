<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ImpuestoGpo extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'impuesto_grupos';

    protected $fillable = [
        'descripcion',
        'activo',
    ];

    public function impuestoGpoRels()
    {
        return $this->hasMany(ImpuestoGpoRel::class);
    }
}
