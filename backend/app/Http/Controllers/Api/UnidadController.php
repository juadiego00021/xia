<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreUnidadRequest;
use App\Http\Requests\Api\UpdateUnidadRequest;
use App\Services\UnidadService;
use Illuminate\Http\JsonResponse;

class UnidadController extends Controller
{
    public function __construct(
        private UnidadService $unidadService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $unidades = $this->unidadService->all();

            return response()->json([
                'success' => true,
                'data'    => $unidades,
                'message' => 'Unidades obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener unidades: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreUnidadRequest $request): JsonResponse
    {
        try {
            $unidad = $this->unidadService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $unidad,
                'message' => 'Unidad creada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear unidad: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $unidad = $this->unidadService->find($id);

            if (!$unidad) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Unidad no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $unidad,
                'message' => 'Unidad obtenida exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener unidad: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateUnidadRequest $request, int $id): JsonResponse
    {
        try {
            $unidad = $this->unidadService->update($id, $request->validated());

            if (!$unidad) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Unidad no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $unidad,
                'message' => 'Unidad actualizada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar unidad: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->unidadService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Unidad no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Unidad eliminada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar unidad: ' . $e->getMessage(),
            ], 500);
        }
    }
}
