<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\AjustarStockRequest;
use App\Services\InventarioService;
use Illuminate\Http\JsonResponse;

class InventarioController extends Controller
{
    public function __construct(
        private InventarioService $inventarioService
    ) {}

    public function indexByAlmacen(int $almacenId): JsonResponse
    {
        try {
            $inventarios = $this->inventarioService->findByAlmacen($almacenId);

            return response()->json([
                'success' => true,
                'data'    => $inventarios,
                'message' => 'Inventario obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener inventario: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $inventario = $this->inventarioService->find($id);

            if (!$inventario) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Inventario no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $inventario,
                'message' => 'Inventario obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener inventario: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function ajustarStock(AjustarStockRequest $request, int $id): JsonResponse
    {
        try {
            $inventario = $this->inventarioService->adjustStock(
                $id,
                $request->cantidad,
                $request->tipo
            );

            if (!$inventario) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Inventario no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $inventario,
                'message' => 'Stock ajustado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al ajustar stock: ' . $e->getMessage(),
            ], 500);
        }
    }
}
