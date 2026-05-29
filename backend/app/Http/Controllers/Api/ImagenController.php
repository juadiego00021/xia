<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreImagenRequest;
use App\Services\ImagenService;
use Illuminate\Http\JsonResponse;

class ImagenController extends Controller
{
    public function __construct(
        private ImagenService $imagenService
    ) {}

    public function store(StoreImagenRequest $request): JsonResponse
    {
        try {
            $imagen = $this->imagenService->upload(
                $request->producto_id,
                $request->file('images')
            );

            return response()->json([
                'success' => true,
                'data'    => $imagen,
                'message' => 'Imagen almacenada exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al almacenar imagen: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->imagenService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Imagen no encontrada.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Imagen eliminada exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar imagen: ' . $e->getMessage(),
            ], 500);
        }
    }
}
