<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreMarcaRequest;
use App\Http\Requests\Api\UpdateMarcaRequest;
use App\Services\MarcaService;
use Illuminate\Http\JsonResponse;

class MarcaController extends Controller
{
    public function __construct(
        private MarcaService $marcaService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $marcas = $this->marcaService->all();

            return response()->json([
                'success' => true,
                'data'    => $marcas,
                'message' => 'Marcas obtenidas exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener marcas: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreMarcaRequest $request): JsonResponse
    {
        try {
            $marca = $this->marcaService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $marca,
                'message' => 'Marca creada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear marca: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $marca = $this->marcaService->find($id);

            if (!$marca) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Marca no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $marca,
                'message' => 'Marca obtenida exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener marca: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateMarcaRequest $request, int $id): JsonResponse
    {
        try {
            $marca = $this->marcaService->update($id, $request->validated());

            if (!$marca) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Marca no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $marca,
                'message' => 'Marca actualizada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar marca: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->marcaService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Marca no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Marca eliminada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar marca: ' . $e->getMessage(),
            ], 500);
        }
    }
}
