<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\ReporteService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReporteController extends Controller
{
    public function __construct(
        private ReporteService $reporteService
    ) {}

    public function ventasDiarias(Request $request): JsonResponse
    {
        try {
            $fecha = $request->input('fecha', now()->format('Y-m-d'));
            $ventas = $this->reporteService->ventasDiarias($fecha);

            return response()->json([
                'success' => true,
                'data'    => $ventas,
                'message' => 'Reporte de ventas diarias obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al generar reporte: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function inventarioBajo(Request $request): JsonResponse
    {
        try {
            $almacenId = $request->input('almacen_id');
            $inventario = $this->reporteService->inventarioBajo($almacenId);

            return response()->json([
                'success' => true,
                'data'    => $inventario,
                'message' => 'Reporte de inventario bajo obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al generar reporte: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function cortesZ(Request $request): JsonResponse
    {
        try {
            $fecha = $request->input('fecha', now()->format('Y-m-d'));
            $corte = $this->reporteService->cortesZ($fecha);

            return response()->json([
                'success' => true,
                'data'    => $corte,
                'message' => 'Corte Z obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al generar corte Z: ' . $e->getMessage(),
            ], 500);
        }
    }
}
