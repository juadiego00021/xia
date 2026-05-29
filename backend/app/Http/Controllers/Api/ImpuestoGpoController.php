<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreImpuestoGpoRequest;
use App\Http\Requests\Api\UpdateImpuestoGpoRequest;
use App\Services\ImpuestoGpoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ImpuestoGpoController extends Controller
{
    public function __construct(
        private ImpuestoGpoService $impuestoGpoService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $grupos = $this->impuestoGpoService->all();

            return response()->json([
                'success' => true,
                'data'    => $grupos,
                'message' => 'Grupos de impuestos obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener grupos: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreImpuestoGpoRequest $request): JsonResponse
    {
        try {
            $grupo = $this->impuestoGpoService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $grupo,
                'message' => 'Grupo de impuestos creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear grupo: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $grupo = $this->impuestoGpoService->find($id);

            if (!$grupo) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Grupo de impuestos no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $grupo,
                'message' => 'Grupo de impuestos obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener grupo: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateImpuestoGpoRequest $request, int $id): JsonResponse
    {
        try {
            $grupo = $this->impuestoGpoService->update($id, $request->validated());

            if (!$grupo) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Grupo de impuestos no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $grupo,
                'message' => 'Grupo de impuestos actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar grupo: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->impuestoGpoService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Grupo de impuestos no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Grupo de impuestos eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar grupo: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function attachImpuesto(Request $request, int $gpoId): JsonResponse
    {
        try {
            $request->validate(['impuesto_id' => 'required|integer|exists:impuestos,id']);

            $this->impuestoGpoService->attachImpuesto($gpoId, $request->impuesto_id);

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Impuesto agregado al grupo exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al agregar impuesto: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function detachImpuesto(Request $request, int $gpoId): JsonResponse
    {
        try {
            $request->validate(['impuesto_id' => 'required|integer|exists:impuestos,id']);

            $this->impuestoGpoService->detachImpuesto($gpoId, $request->impuesto_id);

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Impuesto removido del grupo exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al remover impuesto: ' . $e->getMessage(),
            ], 500);
        }
    }
}
