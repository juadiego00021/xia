<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreSegmentoRequest;
use App\Http\Requests\Api\UpdateSegmentoRequest;
use App\Services\SegmentoService;
use Illuminate\Http\JsonResponse;

class SegmentoController extends Controller
{
    public function __construct(
        private SegmentoService $segmentoService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $segmentos = $this->segmentoService->all();

            return response()->json([
                'success' => true,
                'data'    => $segmentos,
                'message' => 'Segmentos obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener segmentos: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreSegmentoRequest $request): JsonResponse
    {
        try {
            $segmento = $this->segmentoService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $segmento,
                'message' => 'Segmento creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear segmento: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $segmento = $this->segmentoService->find($id);

            if (!$segmento) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Segmento no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $segmento,
                'message' => 'Segmento obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener segmento: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateSegmentoRequest $request, int $id): JsonResponse
    {
        try {
            $segmento = $this->segmentoService->update($id, $request->validated());

            if (!$segmento) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Segmento no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $segmento,
                'message' => 'Segmento actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar segmento: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->segmentoService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Segmento no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Segmento eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar segmento: ' . $e->getMessage(),
            ], 500);
        }
    }
}
