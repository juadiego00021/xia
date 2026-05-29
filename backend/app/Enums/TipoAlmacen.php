<?php

namespace App\Enums;

enum TipoAlmacen: string
{
    case GENERAL = 'GENERAL';
    case TIENDA = 'TIENDA';
    case CEDIS = 'CEDIS';

    public function label(): string
    {
        return match($this) {
            self::GENERAL => 'General',
            self::TIENDA => 'Tienda',
            self::CEDIS => 'CEDIS',
        };
    }
}
