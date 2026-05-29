export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  activo: boolean;
}

export interface Marca {
  id: number;
  codigo: string;
  descripcion: string;
  activo: boolean;
  created_at?: string;
}

export interface Fabricante { id: number; codigo: string; descripcion: string; activo: boolean; }
export interface Segmento { id: number; codigo: string; descripcion: string; activo: boolean; }
export interface Presentacion { id: number; codigo: string; descripcion: string; activo: boolean; }
export interface Unidad { id: number; codigo: string; descripcion: string; abreviatura: string; activo: boolean; }
export interface SubUnidad { id: number; codigo: string; descripcion: string; unidad_id: number; factor_conversion: number; activo: boolean; unidad?: Unidad; }

export interface Producto {
  id: number; sku: string; codigo_barras?: string; descripcion: string;
  marca_id: number; fabricante_id: number; segmento_id: number; presentacion_id: number;
  unidad_id: number; sub_unidad_id?: number; precio_compra: number; precio_venta: number;
  stock_minimo: number; stock_maximo: number; iva: number; ieps: number; activo: boolean;
  marca?: Marca; fabricante?: Fabricante; segmento?: Segmento;
  presentacion?: Presentacion; unidad?: Unidad; sub_unidad?: SubUnidad;
  imagenes?: Imagen[]; precios?: ProductoPrecio[]; impuestos?: ProductoImpuestoRel[];
}

export interface Imagen { id: number; producto_id: number; url: string; orden: number; activo: boolean; }
export interface ProductoPrecio { id: number; producto_id: number; precio_compra: number; precio_venta: number; fecha_inicio: string; fecha_fin?: string; }
export interface Impuesto { id: number; clave_sat: string; descripcion: string; tasa: number; activo: boolean; }
export interface ImpuestoGpo { id: number; descripcion: string; activo: boolean; impuestos?: Impuesto[]; }
export interface ProductoImpuestoRel { id: number; producto_id: number; impuesto_id: number; impuesto?: Impuesto; }

export interface Almacen { id: number; codigo: string; descripcion: string; direccion?: string; tipo: 'GENERAL' | 'TIENDA' | 'CEDIS'; activo: boolean; }
export interface Carga { id: number; almacen_id: number; user_id: number; folio: string; estatus: string; fecha: string; almacen?: Almacen; user?: User; detalles?: CargaDetalle[]; }
export interface CargaDetalle { id: number; carga_id: number; producto_id: number; cantidad: number; costo_unitario: number; producto?: Producto; }
export interface Inventario { id: number; almacen_id: number; producto_id: number; stock_actual: number; stock_minimo: number; stock_maximo: number; producto?: Producto; almacen?: Almacen; }

export interface Cliente { id: number; codigo?: string; nombre: string; rfc?: string; email?: string; telefono?: string; direccion?: string; activo: boolean; }
export interface Venta { id: number; folio: string; cliente_id?: number; user_id: number; almacen_id: number; subtotal: number; impuesto_total: number; total: number; forma_pago: string; estatus: string; fecha: string; cliente?: Cliente; user?: User; almacen?: Almacen; detalles?: VentaDetalle[]; }
export interface VentaDetalle { id: number; venta_id: number; producto_id: number; cantidad: number; precio_unitario: number; impuesto: number; subtotal: number; producto?: Producto; }

export interface DashboardResumen { productos_count: number; ventas_hoy_count: number; ventas_hoy_total: number; inventario_bajo_count: number; cargas_pendientes_count: number; }

export interface ApiResponse<T> { success: boolean; data: T; message: string; }

export interface CartItem { producto: Producto; cantidad: number; precio_unitario: number; subtotal: number; impuesto: number; }

export type FormaPago = 'EFECTIVO' | 'TARJETA' | 'TRANSFERENCIA';
