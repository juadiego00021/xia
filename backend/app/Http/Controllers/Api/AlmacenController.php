<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreAlmacenRequest;
use App\Http\Requests\Api\UpdateAlmacenRequest;
use App\Services\AlmacenService;
use Illuminate\Http\JsonResponse;

class AlmacenController extends Controller
{
    public function __construct(
        private AlmacenService $almacenService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $almacenes = $this->almacenService->all();

            return response()->json([
                'success' => true,
                'data'    => $almacenes,
                'message' => 'Almacenes obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener almacenes: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreAlmacenRequest $request): JsonResponse
    {
        try {
            $almacen = $this->almacenService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $almacen,
                'message' => 'Almacén creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear almacén: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $almacen = $this->almacenService->find($id);

            if (!$almacen) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Almacén no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $almacen,
                'message' => 'Almacén obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener almacén: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateAlmacenRequest $request, int $id): JsonResponse
    {
        try {
            $almacen = $this->almacenService->update($id, $request->validated());

            if (!$almacen) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Almacén no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $almacen,
                'message' => 'Almacén actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar almacén: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->almacenService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Almacén no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Almacén eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar almacén: ' . $e->getMessage(),
            ], 500);
        }
    }
}
