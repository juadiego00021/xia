<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ImpuestoGpoRel extends Model
{
    use HasFactory;

    protected $table = 'impuesto_grupo_detalles';

    protected $fillable = [
        'impuesto_id',
        'impuesto_gpo_id',
    ];

    public function impuesto()
    {
        return $this->belongsTo(Impuesto::class);
    }

    public function impuestoGpo()
    {
        return $this->belongsTo(ImpuestoGpo::class);
    }
}
