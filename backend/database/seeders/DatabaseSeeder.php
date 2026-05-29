<?php

namespace Database\Seeders;

use App\Models\Marca;
use App\Models\Fabricante;
use App\Models\Segmento;
use App\Models\Presentacion;
use App\Models\Unidad;
use App\Models\SubUnidad;
use App\Models\Almacen;
use App\Models\Inventario;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Usuarios
        User::updateOrCreate(
            ['email' => 'admin@xia.com'],
            [
                'name' => 'Administrador',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'activo' => true,
            ]
        );

        User::updateOrCreate(
            ['email' => 'cajero@xia.com'],
            [
                'name' => 'Cajero',
                'password' => Hash::make('password'),
                'role' => 'cajero',
                'activo' => true,
            ]
        );

        // Almacenes (por lo menos uno para ventas)
        Almacen::updateOrCreate(
            ['codigo' => '001'],
            [
                'descripcion' => 'Tienda Principal',
                'direccion' => 'Calle Principal #123',
                'tipo' => 'TIENDA',
                'activo' => true,
            ]
        );
        Almacen::updateOrCreate(
            ['codigo' => '002'],
            [
                'descripcion' => 'Bodega Central',
                'direccion' => 'Av. Industrial #456',
                'tipo' => 'CEDIS',
                'activo' => true,
            ]
        );

        // Marcas
        $marcas = ['Sin Marca', 'Nike', 'Adidas', 'Puma', 'Apple', 'Samsung', 'Sony', 'LG', 'HP', 'Dell'];
        foreach ($marcas as $i => $m) {
            Marca::updateOrCreate(
                ['codigo' => str_pad((string)($i + 1), 3, '0', STR_PAD_LEFT)],
                ['descripcion' => $m, 'activo' => true]
            );
        }

        // Fabricantes
        $fabs = ['Genérico', 'Nike Inc.', 'Adidas AG', 'Apple Inc.', 'Samsung Electronics', 'Sony Corp.', 'LG Electronics', 'HP Inc.', 'Dell Technologies', 'Coca-Cola Company'];
        foreach ($fabs as $i => $f) {
            Fabricante::updateOrCreate(
                ['codigo' => str_pad((string)($i + 1), 3, '0', STR_PAD_LEFT)],
                ['descripcion' => $f, 'activo' => true]
            );
        }

        // Segmentos
        $segs = ['General', 'Deportes', 'Tecnología', 'Hogar', 'Alimentos', 'Bebidas', 'Ropa', 'Calzado', 'Electrónica', 'Juguetes'];
        foreach ($segs as $i => $s) {
            Segmento::updateOrCreate(
                ['codigo' => str_pad((string)($i + 1), 3, '0', STR_PAD_LEFT)],
                ['descripcion' => $s, 'activo' => true]
            );
        }

        // Presentaciones
        $pres = ['Unidad', 'Caja', 'Paquete', 'Bolsa', 'Botella', 'Lata', 'Display', 'Granel', 'Kit', 'Caja 12pz'];
        foreach ($pres as $i => $p) {
            Presentacion::updateOrCreate(
                ['codigo' => str_pad((string)($i + 1), 3, '0', STR_PAD_LEFT)],
                ['descripcion' => $p, 'activo' => true]
            );
        }

        // Unidades
        $unds = [
            ['codigo' => '001', 'descripcion' => 'Pieza', 'abreviatura' => 'pza'],
            ['codigo' => '002', 'descripcion' => 'Kilogramo', 'abreviatura' => 'kg'],
            ['codigo' => '003', 'descripcion' => 'Litro', 'abreviatura' => 'l'],
            ['codigo' => '004', 'descripcion' => 'Metro', 'abreviatura' => 'm'],
            ['codigo' => '005', 'descripcion' => 'Caja', 'abreviatura' => 'caja'],
            ['codigo' => '006', 'descripcion' => 'Paquete', 'abreviatura' => 'pkg'],
            ['codigo' => '007', 'descripcion' => 'Gramo', 'abreviatura' => 'g'],
            ['codigo' => '008', 'descripcion' => 'Mililitro', 'abreviatura' => 'ml'],
        ];
        foreach ($unds as $u) {
            Unidad::updateOrCreate(
                ['codigo' => $u['codigo']],
                ['descripcion' => $u['descripcion'], 'abreviatura' => $u['abreviatura'], 'activo' => true]
            );
        }

        // Sub-unidades
        $subs = [
            ['codigo' => '001', 'descripcion' => 'Docena', 'unidad_id' => 1, 'factor_conversion' => 12],
            ['codigo' => '002', 'descripcion' => 'Media docena', 'unidad_id' => 1, 'factor_conversion' => 6],
            ['codigo' => '003', 'descripcion' => 'Millar', 'unidad_id' => 1, 'factor_conversion' => 1000],
            ['codigo' => '004', 'descripcion' => 'Media caja', 'unidad_id' => 5, 'factor_conversion' => 0.5],
        ];
        foreach ($subs as $s) {
            SubUnidad::updateOrCreate(
                ['codigo' => $s['codigo']],
                [
                    'descripcion' => $s['descripcion'],
                    'unidad_id' => $s['unidad_id'],
                    'factor_conversion' => $s['factor_conversion'],
                    'activo' => true
                ]
            );
        }

        // Inventario inicial en Tienda Principal (almacén ID 1)
        // Si ya hay productos, les damos stock
        $productosExistentes = \App\Models\Producto::all();
        foreach ($productosExistentes as $producto) {
            Inventario::updateOrCreate(
                ['almacen_id' => 1, 'producto_id' => $producto->id],
                [
                    'stock_actual' => 100,
                    'stock_minimo' => $producto->stock_minimo,
                    'stock_maximo' => $producto->stock_maximo,
                ]
            );
        }
    }
}
