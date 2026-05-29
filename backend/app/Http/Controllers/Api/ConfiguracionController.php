<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\UpdateConfiguracionRequest;
use App\Services\ConfiguracionService;
use Illuminate\Http\JsonResponse;

class ConfiguracionController extends Controller
{
    public function __construct(
        private ConfiguracionService $configuracionService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $configuraciones = $this->configuracionService->all();

            $mapped = [];
            foreach ($configuraciones as $config) {
                $mapped[$config->clave] = $config->valor;
            }

            return response()->json([
                'success' => true,
                'data'    => $mapped,
                'message' => 'Configuraciones obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener configuraciones: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateConfiguracionRequest $request): JsonResponse
    {
        try {
            $configuraciones = $this->configuracionService->bulkUpdate($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $configuraciones,
                'message' => 'Configuración actualizada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar configuración: ' . $e->getMessage(),
            ], 500);
        }
    }
}
