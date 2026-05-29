<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreSubUnidadRequest;
use App\Http\Requests\Api\UpdateSubUnidadRequest;
use App\Services\SubUnidadService;
use Illuminate\Http\JsonResponse;

class SubUnidadController extends Controller
{
    public function __construct(
        private SubUnidadService $subUnidadService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $subUnidades = $this->subUnidadService->all();

            return response()->json([
                'success' => true,
                'data'    => $subUnidades,
                'message' => 'SubUnidades obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener subunidades: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreSubUnidadRequest $request): JsonResponse
    {
        try {
            $subUnidad = $this->subUnidadService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $subUnidad,
                'message' => 'SubUnidad creada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear subunidad: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $subUnidad = $this->subUnidadService->find($id);

            if (!$subUnidad) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'SubUnidad no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $subUnidad,
                'message' => 'SubUnidad obtenida exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener subunidad: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateSubUnidadRequest $request, int $id): JsonResponse
    {
        try {
            $subUnidad = $this->subUnidadService->update($id, $request->validated());

            if (!$subUnidad) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'SubUnidad no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $subUnidad,
                'message' => 'SubUnidad actualizada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar subunidad: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->subUnidadService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'SubUnidad no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'SubUnidad eliminada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar subunidad: ' . $e->getMessage(),
            ], 500);
        }
    }
}
