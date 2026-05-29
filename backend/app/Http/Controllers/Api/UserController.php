<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        try {
            $users = User::all();
            return response()->json([
                'success' => true,
                'data' => $users,
                'message' => 'Usuarios obtenidos exitosamente.',
            ]);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data' => null,
                'message' => 'Error: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function store(Request $request): JsonResponse
    {
        try {
            $data = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|max:255|unique:users',
                'password' => 'required|string|min:6',
                'role' => 'required|string|in:admin,cajero',
                'activo' => 'boolean',
            ]);

            $data['password'] = Hash::make($data['password']);
            $data['activo'] = $data['activo'] ?? true;

            $user = User::create($data);

            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'Usuario creado exitosamente.',
            ], 201);
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'data' => null,
                'message' => 'Error: ' . $e->getMessage(),
            ], 500);
        }
    }

    public function show(int $id): JsonResponse
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json(['success' => false, 'data' => null, 'message' => 'Usuario no encontrado.'], 404);
            }
            return response()->json([
                'success' => true,
                'data' => $user,
                'message' => 'Usuario obtenido.',
            ]);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'data' => null, 'message' => 'Error: ' . $e->getMessage()], 500);
        }
    }

    public function update(Request $request, int $id): JsonResponse
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json(['success' => false, 'data' => null, 'message' => 'Usuario no encontrado.'], 404);
            }

            $data = $request->validate([
                'name' => 'sometimes|string|max:255',
                'email' => ['sometimes', 'email', 'max:255', Rule::unique('users')->ignore($id)],
                'password' => 'sometimes|string|min:6',
                'role' => 'sometimes|string|in:admin,cajero',
                'activo' => 'sometimes|boolean',
            ]);

            if (isset($data['password'])) {
                $data['password'] = Hash::make($data['password']);
            }

            $user->update($data);

            return response()->json([
                'success' => true,
                'data' => $user->fresh(),
                'message' => 'Usuario actualizado.',
            ]);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'data' => null, 'message' => 'Error: ' . $e->getMessage()], 500);
        }
    }

    public function destroy(int $id): JsonResponse
    {
        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json(['success' => false, 'data' => null, 'message' => 'Usuario no encontrado.'], 404);
            }
            $user->delete();
            return response()->json(['success' => true, 'data' => null, 'message' => 'Usuario eliminado.']);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'data' => null, 'message' => 'Error: ' . $e->getMessage()], 500);
        }
    }
}
