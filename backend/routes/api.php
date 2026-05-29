<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MarcaController;
use App\Http\Controllers\Api\FabricanteController;
use App\Http\Controllers\Api\SegmentoController;
use App\Http\Controllers\Api\PresentacionController;
use App\Http\Controllers\Api\UnidadController;
use App\Http\Controllers\Api\SubUnidadController;
use App\Http\Controllers\Api\ProductoController;
use App\Http\Controllers\Api\ImagenController;
use App\Http\Controllers\Api\PrecioController;
use App\Http\Controllers\Api\ImpuestoController;
use App\Http\Controllers\Api\ImpuestoGpoController;
use App\Http\Controllers\Api\AlmacenController;
use App\Http\Controllers\Api\CargaController;
use App\Http\Controllers\Api\InventarioController;
use App\Http\Controllers\Api\ClienteController;
use App\Http\Controllers\Api\VentaController;
use App\Http\Controllers\Api\ConfiguracionController;
use App\Http\Controllers\Api\ReporteController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\DashboardController;

// Public - Autenticacion
Route::post('/login', [AuthController::class, 'login']);

// Protected - Sanctum
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Dashboard
    Route::get('/dashboard/resumen', [DashboardController::class, 'resumen']);

    // Catalogos - CRUD RESTful
    Route::apiResource('marcas', MarcaController::class);
    Route::apiResource('fabricantes', FabricanteController::class);
    Route::apiResource('segmentos', SegmentoController::class);
    Route::apiResource('presentaciones', PresentacionController::class);
    Route::apiResource('unidades', UnidadController::class);
    Route::apiResource('sub-unidades', SubUnidadController::class);

    // Productos
    Route::apiResource('productos', ProductoController::class);
    Route::get('productos/buscar/sku/{sku}', [ProductoController::class, 'searchBySku']);
    Route::get('productos/buscar/codigo/{codigo}', [ProductoController::class, 'searchByBarcode']);

    // Imagenes de productos
    Route::post('productos/{producto}/imagenes', [ImagenController::class, 'store']);
    Route::delete('imagenes/{imagen}', [ImagenController::class, 'destroy']);

    // Precios historicos
    Route::get('productos/{producto}/precios', [PrecioController::class, 'indexByProducto']);
    Route::post('productos/{producto}/precios', [PrecioController::class, 'store']);
    Route::put('precios/{precio}', [PrecioController::class, 'update']);

    // Impuestos
    Route::apiResource('impuestos', ImpuestoController::class);
    Route::apiResource('impuesto-grupos', ImpuestoGpoController::class);
    Route::post('impuesto-grupos/{grupo}/impuestos/{impuesto}', [ImpuestoGpoController::class, 'attachImpuesto']);
    Route::delete('impuesto-grupos/{grupo}/impuestos/{impuesto}', [ImpuestoGpoController::class, 'detachImpuesto']);

    // Almacenes
    Route::apiResource('almacenes', AlmacenController::class);

    // Cargas de inventario
    Route::apiResource('cargas', CargaController::class);
    Route::patch('cargas/{carga}/estatus', [CargaController::class, 'updateStatus']);

    // Inventario
    Route::get('inventario/almacen/{almacen}', [InventarioController::class, 'indexByAlmacen']);
    Route::get('inventario/{id}', [InventarioController::class, 'show']);
    Route::post('inventario/ajustar', [InventarioController::class, 'ajustarStock']);

    // Clientes
    Route::apiResource('clientes', ClienteController::class);
    Route::get('clientes/buscar/rfc/{rfc}', [ClienteController::class, 'searchByRfc']);

    // Ventas
    Route::get('ventas', [VentaController::class, 'index']);
    Route::post('ventas', [VentaController::class, 'store']);
    Route::get('ventas/{venta}', [VentaController::class, 'show']);
    Route::get('ventas/{venta}/ticket', [VentaController::class, 'ticket']);

    // Usuarios
    Route::apiResource('usuarios', UserController::class);

    // Configuracion
    Route::get('configuracion', [ConfiguracionController::class, 'index']);
    Route::put('configuracion', [ConfiguracionController::class, 'update']);

    // Reportes
    Route::get('reportes/ventas-diarias', [ReporteController::class, 'ventasDiarias']);
    Route::get('reportes/inventario-bajo', [ReporteController::class, 'inventarioBajo']);
    Route::get('reportes/cortes-z', [ReporteController::class, 'cortesZ']);
});
