<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $table = 'users';

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'activo',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function almacenes()
    {
        return $this->belongsToMany(Almacen::class, 'user_almacen')
            ->using(UserAlmacen::class);
    }

    public function cargas()
    {
        return $this->hasMany(Carga::class);
    }

    public function ventas()
    {
        return $this->hasMany(Venta::class);
    }
}
