<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Carga extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'cargas';

    protected $fillable = [
        'almacen_id',
        'user_id',
        'folio',
        'estatus',
        'fecha',
    ];

    public function almacen()
    {
        return $this->belongsTo(Almacen::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function detalles()
    {
        return $this->hasMany(CargaDetalle::class);
    }
}
