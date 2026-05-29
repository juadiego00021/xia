<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreProductoRequest;
use App\Http\Requests\Api\UpdateProductoRequest;
use App\Services\ProductoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductoController extends Controller
{
    public function __construct(
        private ProductoService $productoService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $productos = $this->productoService->all();

            return response()->json([
                'success' => true,
                'data'    => $productos,
                'message' => 'Productos obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener productos: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreProductoRequest $request): JsonResponse
    {
        try {
            $producto = $this->productoService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $producto,
                'message' => 'Producto creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear producto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $producto = $this->productoService->find($id);

            if (!$producto) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Producto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $producto,
                'message' => 'Producto obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener producto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateProductoRequest $request, int $id): JsonResponse
    {
        try {
            $producto = $this->productoService->update($id, $request->validated());

            if (!$producto) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Producto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $producto,
                'message' => 'Producto actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar producto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->productoService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Producto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Producto eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar producto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function searchBySku(Request $request): JsonResponse
    {
        try {
            $request->validate(['sku' => 'required|string']);
            $producto = $this->productoService->findBySku($request->sku);

            if (!$producto) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Producto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $producto,
                'message' => 'Producto encontrado.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al buscar producto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function searchByBarcode(Request $request): JsonResponse
    {
        try {
            $request->validate(['codigo_barras' => 'required|string']);
            $producto = $this->productoService->findByBarcode($request->codigo_barras);

            if (!$producto) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Producto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $producto,
                'message' => 'Producto encontrado.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al buscar producto: ' . $e->getMessage(),
            ], 500);
        }
    }
}
