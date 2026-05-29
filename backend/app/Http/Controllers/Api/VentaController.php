<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreVentaRequest;
use App\Services\VentaService;
use Illuminate\Http\JsonResponse;

class VentaController extends Controller
{
    public function __construct(
        private VentaService $ventaService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $ventas = $this->ventaService->all();

            return response()->json([
                'success' => true,
                'data'    => $ventas,
                'message' => 'Ventas obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener ventas: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreVentaRequest $request): JsonResponse
    {
        try {
            $venta = $this->ventaService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $venta,
                'message' => 'Venta registrada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al registrar venta: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $venta = $this->ventaService->find($id);

            if (!$venta) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Venta no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $venta,
                'message' => 'Venta obtenida exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener venta: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function ticket(int $id): JsonResponse
    {
        try {
            $ticket = $this->ventaService->getTicket($id);

            return response()->json([
                'success' => true,
                'data'    => $ticket,
                'message' => 'Ticket generado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al generar ticket: ' . $e->getMessage(),
            ], 500);
        }
    }
}
