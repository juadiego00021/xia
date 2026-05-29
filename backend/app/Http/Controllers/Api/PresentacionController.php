<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StorePresentacionRequest;
use App\Http\Requests\Api\UpdatePresentacionRequest;
use App\Services\PresentacionService;
use Illuminate\Http\JsonResponse;

class PresentacionController extends Controller
{
    public function __construct(
        private PresentacionService $presentacionService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $presentaciones = $this->presentacionService->all();

            return response()->json([
                'success' => true,
                'data'    => $presentaciones,
                'message' => 'Presentaciones obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener presentaciones: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StorePresentacionRequest $request): JsonResponse
    {
        try {
            $presentacion = $this->presentacionService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $presentacion,
                'message' => 'Presentación creada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear presentación: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $presentacion = $this->presentacionService->find($id);

            if (!$presentacion) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Presentación no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $presentacion,
                'message' => 'Presentación obtenida exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener presentación: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdatePresentacionRequest $request, int $id): JsonResponse
    {
        try {
            $presentacion = $this->presentacionService->update($id, $request->validated());

            if (!$presentacion) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Presentación no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $presentacion,
                'message' => 'Presentación actualizada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar presentación: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->presentacionService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Presentación no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Presentación eliminada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar presentación: ' . $e->getMessage(),
            ], 500);
        }
    }
}
