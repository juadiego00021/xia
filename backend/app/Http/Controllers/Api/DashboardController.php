<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\DashboardService;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __construct(
        private DashboardService $dashboardService
    ) {}

    public function resumen(): JsonResponse
    {
        try {
            $resumen = $this->dashboardService->resumen();

            return response()->json([
                'success' => true,
                'data'    => $resumen,
                'message' => 'Resumen del dashboard obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener resumen: ' . $e->getMessage(),
            ], 500);
        }
    }
}
