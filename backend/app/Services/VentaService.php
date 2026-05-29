<?php

namespace App\Services;

use App\Models\Almacen;
use App\Models\Inventario;
use App\Models\Venta;
use App\Models\VentaDetalle;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class VentaService
{
    public function __construct(
        private Venta $venta,
        private VentaDetalle $ventaDetalle,
        private Inventario $inventario
    ) {}

    public function index(?string $fechaDesde = null, ?string $fechaHasta = null, ?int $almacenId = null): Collection
    {
        $query = $this->venta->with(['cliente', 'user', 'almacen', 'detalles.producto']);

        if ($fechaDesde) {
            $query->whereDate('fecha', '>=', $fechaDesde);
        }

        if ($fechaHasta) {
            $query->whereDate('fecha', '<=', $fechaHasta);
        }

        if ($almacenId) {
            $query->where('almacen_id', $almacenId);
        }

        return $query->orderBy('fecha', 'desc')->get();
    }

    public function store(array $data): Venta
    {
        return DB::transaction(function () use ($data) {
            $detalles = $data['detalles'] ?? [];
            unset($data['detalles']);

            // Generar folio automático
            $ultimo = $this->venta->withTrashed()->orderBy('id', 'desc')->first();
            $siguiente = ($ultimo ? $ultimo->id : 0) + 1;
            $data['folio'] = 'V-' . date('Ymd') . '-' . str_pad((string) $siguiente, 5, '0', STR_PAD_LEFT);

            // Asignar usuario autenticado
            $data['user_id'] = Auth::id();

            // Si no hay almacén, usar el primero activo
            if (empty($data['almacen_id'])) {
                $almacen = Almacen::where('activo', true)->first();
                if (!$almacen) {
                    throw new \Exception('No hay almacenes configurados. Crea un almacén antes de registrar ventas.');
                }
                $data['almacen_id'] = $almacen->id;
            }

            // Defaults
            $data['estatus'] = $data['estatus'] ?? 'COMPLETADA';
            $data['fecha'] = $data['fecha'] ?? now()->toDateString();
            $data['impuesto_total'] = $data['impuesto_total'] ?? 0;

            $venta = $this->venta->create($data);

            foreach ($detalles as $detalle) {
                $this->ventaDetalle->create([
                    'venta_id'        => $venta->id,
                    'producto_id'     => $detalle['producto_id'],
                    'cantidad'        => $detalle['cantidad'],
                    'precio_unitario' => $detalle['precio_unitario'],
                    'impuesto'        => $detalle['impuesto'] ?? 0,
                    'subtotal'        => $detalle['subtotal'],
                ]);

                // Actualizar inventario
                $inventario = $this->inventario
                    ->where('almacen_id', $venta->almacen_id)
                    ->where('producto_id', $detalle['producto_id'])
                    ->first();

                if ($inventario) {
                    $inventario->stock_actual -= $detalle['cantidad'];
                    $inventario->save();
                }
            }

            return $venta->load(['cliente', 'user', 'almacen', 'detalles.producto']);
        });
    }

    public function show(int $id): Venta
    {
        $venta = $this->venta->with(['cliente', 'user', 'almacen', 'detalles.producto'])->find($id);

        if (!$venta) {
            throw new ModelNotFoundException("Venta con ID {$id} no encontrada.");
        }

        return $venta;
    }

    public function getTicket(int $id): Venta
    {
        return $this->venta->with([
            'cliente',
            'user',
            'almacen',
            'detalles.producto' => function ($query) {
                $query->with(['marca', 'presentacion']);
            },
        ])->findOrFail($id);
    }

    public function all(): Collection { return $this->index(); }
    public function create(array $data): Venta { return $this->store($data); }
    public function find(int $id) { try { return $this->show($id); } catch (\Exception $e) { return null; } }
}
