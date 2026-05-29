<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StorePrecioRequest;
use App\Http\Requests\Api\UpdatePrecioRequest;
use App\Services\PrecioService;
use Illuminate\Http\JsonResponse;

class PrecioController extends Controller
{
    public function __construct(
        private PrecioService $precioService
    ) {}

    public function indexByProducto(int $productoId): JsonResponse
    {
        try {
            $precios = $this->precioService->findByProducto($productoId);

            return response()->json([
                'success' => true,
                'data'    => $precios,
                'message' => 'Precios obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener precios: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StorePrecioRequest $request): JsonResponse
    {
        try {
            $precio = $this->precioService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $precio,
                'message' => 'Precio creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear precio: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdatePrecioRequest $request, int $id): JsonResponse
    {
        try {
            $precio = $this->precioService->update($id, $request->validated());

            if (!$precio) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Precio no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $precio,
                'message' => 'Precio actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar precio: ' . $e->getMessage(),
            ], 500);
        }
    }
}
