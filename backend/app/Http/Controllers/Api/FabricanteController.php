<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreFabricanteRequest;
use App\Http\Requests\Api\UpdateFabricanteRequest;
use App\Services\FabricanteService;
use Illuminate\Http\JsonResponse;

class FabricanteController extends Controller
{
    public function __construct(
        private FabricanteService $fabricanteService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $fabricantes = $this->fabricanteService->all();

            return response()->json([
                'success' => true,
                'data'    => $fabricantes,
                'message' => 'Fabricantes obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener fabricantes: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreFabricanteRequest $request): JsonResponse
    {
        try {
            $fabricante = $this->fabricanteService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $fabricante,
                'message' => 'Fabricante creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear fabricante: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $fabricante = $this->fabricanteService->find($id);

            if (!$fabricante) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Fabricante no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $fabricante,
                'message' => 'Fabricante obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener fabricante: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateFabricanteRequest $request, int $id): JsonResponse
    {
        try {
            $fabricante = $this->fabricanteService->update($id, $request->validated());

            if (!$fabricante) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Fabricante no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $fabricante,
                'message' => 'Fabricante actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar fabricante: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->fabricanteService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Fabricante no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Fabricante eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar fabricante: ' . $e->getMessage(),
            ], 500);
        }
    }
}
