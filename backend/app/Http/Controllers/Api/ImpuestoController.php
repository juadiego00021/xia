<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreImpuestoRequest;
use App\Http\Requests\Api\UpdateImpuestoRequest;
use App\Services\ImpuestoService;
use Illuminate\Http\JsonResponse;

class ImpuestoController extends Controller
{
    public function __construct(
        private ImpuestoService $impuestoService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $impuestos = $this->impuestoService->all();

            return response()->json([
                'success' => true,
                'data'    => $impuestos,
                'message' => 'Impuestos obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener impuestos: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreImpuestoRequest $request): JsonResponse
    {
        try {
            $impuesto = $this->impuestoService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $impuesto,
                'message' => 'Impuesto creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear impuesto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $impuesto = $this->impuestoService->find($id);

            if (!$impuesto) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Impuesto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $impuesto,
                'message' => 'Impuesto obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener impuesto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateImpuestoRequest $request, int $id): JsonResponse
    {
        try {
            $impuesto = $this->impuestoService->update($id, $request->validated());

            if (!$impuesto) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Impuesto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $impuesto,
                'message' => 'Impuesto actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar impuesto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->impuestoService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Impuesto no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Impuesto eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar impuesto: ' . $e->getMessage(),
            ], 500);
        }
    }
}
