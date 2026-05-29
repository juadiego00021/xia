<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreClienteRequest;
use App\Http\Requests\Api\UpdateClienteRequest;
use App\Services\ClienteService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClienteController extends Controller
{
    public function __construct(
        private ClienteService $clienteService
    ) {}

    public function index(): JsonResponse
    {
        try {
            $clientes = $this->clienteService->all();

            return response()->json([
                'success' => true,
                'data'    => $clientes,
                'message' => 'Clientes obtenidos exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener clientes: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(StoreClienteRequest $request): JsonResponse
    {
        try {
            $cliente = $this->clienteService->create($request->validated());

            return response()->json([
                'success' => true,
                'data'    => $cliente,
                'message' => 'Cliente creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al crear cliente: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $cliente = $this->clienteService->find($id);

            if (!$cliente) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Cliente no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $cliente,
                'message' => 'Cliente obtenido exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al obtener cliente: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateClienteRequest $request, int $id): JsonResponse
    {
        try {
            $cliente = $this->clienteService->update($id, $request->validated());

            if (!$cliente) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Cliente no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $cliente,
                'message' => 'Cliente actualizado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al actualizar cliente: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $deleted = $this->clienteService->delete($id);

            if (!$deleted) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Cliente no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => null,
                'message' => 'Cliente eliminado exitosamente.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al eliminar cliente: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function searchByRfc(string $rfc): JsonResponse
    {
        try {
            $cliente = $this->clienteService->findByRfc($rfc);

            if (!$cliente) {
                return response()->json([
                    'success' => false,
                    'data'    => null,
                    'message' => 'Cliente no encontrado.',
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data'    => $cliente,
                'message' => 'Cliente encontrado.',
            ], 200);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data'    => null,
                'message' => 'Error al buscar cliente: ' . $e->getMessage(),
            ], 500);
        }
    }
}
