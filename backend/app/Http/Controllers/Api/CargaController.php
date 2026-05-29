<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreCargaRequest;
use App\Services\CargaService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CargaController extends Controller
{
    public function __construct(
        private CargaService $cargaService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $cargas = $this->cargaService->all();

            return response()->json([
                'success' => true,
                'data'    => $cargas,
                'message' => 'Cargas obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener cargas: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreCargaRequest $request): JsonResponse
    {
        try {
            $carga = $this->cargaService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $carga,
                'message' => 'Carga creada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear carga: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $carga = $this->cargaService->find($id);

            if (!$carga) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Carga no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $carga,
                'message' => 'Carga obtenida exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener carga: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        try {
            $request->validate([
                'estatus' => 'required|string|in:PENDIENTE,EN_PROCESO,COMPLETADA,CANCELADA',
            ]);

            $carga = $this->cargaService->updateStatus($id, $request->estatus);

            if (!$carga) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Carga no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $carga,
                'message' => 'Estatus de carga actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar estatus: ' . $e->getMessage(),
            ], 500);
        }
    }
}
