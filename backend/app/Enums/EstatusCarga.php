<?php

namespace App\Enums;

enum EstatusCarga: string
{
    case PENDIENTE = 'PENDIENTE';
    case EN_PROCESO = 'EN_PROCESO';
    case COMPLETADA = 'COMPLETADA';
    case CANCELADA = 'CANCELADA';

    public function label(): string
    {
        return match($this) {
            self::PENDIENTE => 'Pendiente',
            self::EN_PROCESO => 'En Proceso',
            self::COMPLETADA => 'Completada',
            self::CANCELADA => 'Cancelada',
        };
    }
}
