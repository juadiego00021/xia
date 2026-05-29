import apiClient from './client';
import type {
  ApiResponse,
  User,
  Marca,
  Fabricante,
  Segmento,
  Presentacion,
  Unidad,
  SubUnidad,
  Producto,
  Imagen,
  ProductoPrecio,
  Impuesto,
  ImpuestoGpo,
  Almacen,
  Carga,
  Inventario,
  Cliente,
  Venta,
  DashboardResumen,
} from '@/types';

// ─── Auth ────────────────────────────────────────────────────────────────────

export async function login(email: string, password: string): Promise<ApiResponse<{ token: string; user: User }>> {
  const { data } = await apiClient.post('/login', { email, password });
  return data;
}

export async function logout(): Promise<ApiResponse<null>> {
  const { data } = await apiClient.post('/logout');
  return data;
}

export async function getMe(): Promise<ApiResponse<User>> {
  const { data } = await apiClient.get('/me');
  return data;
}

// ─── Marcas ──────────────────────────────────────────────────────────────────

export async function getMarcas(): Promise<ApiResponse<Marca[]>> {
  const { data } = await apiClient.get('/marcas');
  return data;
}

export async function createMarca(payload: Partial<Marca>): Promise<ApiResponse<Marca>> {
  const { data } = await apiClient.post('/marcas', payload);
  return data;
}

export async function getMarca(id: number): Promise<ApiResponse<Marca>> {
  const { data } = await apiClient.get(`/marcas/${id}`);
  return data;
}

export async function updateMarca(id: number, payload: Partial<Marca>): Promise<ApiResponse<Marca>> {
  const { data } = await apiClient.put(`/marcas/${id}`, payload);
  return data;
}

export async function deleteMarca(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/marcas/${id}`);
  return data;
}

// ─── Fabricantes ─────────────────────────────────────────────────────────────

export async function getFabricantes(): Promise<ApiResponse<Fabricante[]>> {
  const { data } = await apiClient.get('/fabricantes');
  return data;
}

export async function createFabricante(payload: Partial<Fabricante>): Promise<ApiResponse<Fabricante>> {
  const { data } = await apiClient.post('/fabricantes', payload);
  return data;
}

export async function getFabricante(id: number): Promise<ApiResponse<Fabricante>> {
  const { data } = await apiClient.get(`/fabricantes/${id}`);
  return data;
}

export async function updateFabricante(id: number, payload: Partial<Fabricante>): Promise<ApiResponse<Fabricante>> {
  const { data } = await apiClient.put(`/fabricantes/${id}`, payload);
  return data;
}

export async function deleteFabricante(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/fabricantes/${id}`);
  return data;
}

// ─── Segmentos ───────────────────────────────────────────────────────────────

export async function getSegmentos(): Promise<ApiResponse<Segmento[]>> {
  const { data } = await apiClient.get('/segmentos');
  return data;
}

export async function createSegmento(payload: Partial<Segmento>): Promise<ApiResponse<Segmento>> {
  const { data } = await apiClient.post('/segmentos', payload);
  return data;
}

export async function getSegmento(id: number): Promise<ApiResponse<Segmento>> {
  const { data } = await apiClient.get(`/segmentos/${id}`);
  return data;
}

export async function updateSegmento(id: number, payload: Partial<Segmento>): Promise<ApiResponse<Segmento>> {
  const { data } = await apiClient.put(`/segmentos/${id}`, payload);
  return data;
}

export async function deleteSegmento(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/segmentos/${id}`);
  return data;
}

// ─── Presentaciones ──────────────────────────────────────────────────────────

export async function getPresentaciones(): Promise<ApiResponse<Presentacion[]>> {
  const { data } = await apiClient.get('/presentaciones');
  return data;
}

export async function createPresentacion(payload: Partial<Presentacion>): Promise<ApiResponse<Presentacion>> {
  const { data } = await apiClient.post('/presentaciones', payload);
  return data;
}

export async function getPresentacion(id: number): Promise<ApiResponse<Presentacion>> {
  const { data } = await apiClient.get(`/presentaciones/${id}`);
  return data;
}

export async function updatePresentacion(id: number, payload: Partial<Presentacion>): Promise<ApiResponse<Presentacion>> {
  const { data } = await apiClient.put(`/presentaciones/${id}`, payload);
  return data;
}

export async function deletePresentacion(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/presentaciones/${id}`);
  return data;
}

// ─── Unidades ────────────────────────────────────────────────────────────────

export async function getUnidades(): Promise<ApiResponse<Unidad[]>> {
  const { data } = await apiClient.get('/unidades');
  return data;
}

export async function createUnidad(payload: Partial<Unidad>): Promise<ApiResponse<Unidad>> {
  const { data } = await apiClient.post('/unidades', payload);
  return data;
}

export async function getUnidad(id: number): Promise<ApiResponse<Unidad>> {
  const { data } = await apiClient.get(`/unidades/${id}`);
  return data;
}

export async function updateUnidad(id: number, payload: Partial<Unidad>): Promise<ApiResponse<Unidad>> {
  const { data } = await apiClient.put(`/unidades/${id}`, payload);
  return data;
}

export async function deleteUnidad(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/unidades/${id}`);
  return data;
}

// ─── SubUnidades ─────────────────────────────────────────────────────────────

export async function getSubUnidades(): Promise<ApiResponse<SubUnidad[]>> {
  const { data } = await apiClient.get('/sub-unidades');
  return data;
}

export async function createSubUnidad(payload: Partial<SubUnidad>): Promise<ApiResponse<SubUnidad>> {
  const { data } = await apiClient.post('/sub-unidades', payload);
  return data;
}

export async function getSubUnidad(id: number): Promise<ApiResponse<SubUnidad>> {
  const { data } = await apiClient.get(`/sub-unidades/${id}`);
  return data;
}

export async function updateSubUnidad(id: number, payload: Partial<SubUnidad>): Promise<ApiResponse<SubUnidad>> {
  const { data } = await apiClient.put(`/sub-unidades/${id}`, payload);
  return data;
}

export async function deleteSubUnidad(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/sub-unidades/${id}`);
  return data;
}

// ─── Productos ───────────────────────────────────────────────────────────────

export async function getProductos(params?: Record<string, unknown>): Promise<ApiResponse<Producto[]>> {
  const { data } = await apiClient.get('/productos', { params });
  return data;
}

export async function createProducto(payload: Partial<Producto>): Promise<ApiResponse<Producto>> {
  const { data } = await apiClient.post('/productos', payload);
  return data;
}

export async function getProducto(id: number): Promise<ApiResponse<Producto>> {
  const { data } = await apiClient.get(`/productos/${id}`);
  return data;
}

export async function updateProducto(id: number, payload: Partial<Producto>): Promise<ApiResponse<Producto>> {
  const { data } = await apiClient.put(`/productos/${id}`, payload);
  return data;
}

export async function deleteProducto(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/productos/${id}`);
  return data;
}

export async function searchProductoBySku(sku: string): Promise<ApiResponse<Producto>> {
  const { data } = await apiClient.get('/productos/search/sku', { params: { sku } });
  return data;
}

export async function searchProductoByBarcode(codigo: string): Promise<ApiResponse<Producto>> {
  const { data } = await apiClient.get('/productos/search/barcode', { params: { codigo } });
  return data;
}

// ─── Imagenes ────────────────────────────────────────────────────────────────

export async function uploadImagenes(productoId: number, payload: FormData): Promise<ApiResponse<Imagen[]>> {
  const { data } = await apiClient.post(`/productos/${productoId}/imagenes`, payload, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

export async function deleteImagen(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/imagenes/${id}`);
  return data;
}

// ─── Precios ─────────────────────────────────────────────────────────────────

export async function getPreciosByProducto(productoId: number): Promise<ApiResponse<ProductoPrecio[]>> {
  const { data } = await apiClient.get(`/productos/${productoId}/precios`);
  return data;
}

export async function createPrecio(productoId: number, payload: Partial<ProductoPrecio>): Promise<ApiResponse<ProductoPrecio>> {
  const { data } = await apiClient.post(`/productos/${productoId}/precios`, payload);
  return data;
}

export async function updatePrecio(id: number, payload: Partial<ProductoPrecio>): Promise<ApiResponse<ProductoPrecio>> {
  const { data } = await apiClient.put(`/precios/${id}`, payload);
  return data;
}

// ─── Impuestos ───────────────────────────────────────────────────────────────

export async function getImpuestos(): Promise<ApiResponse<Impuesto[]>> {
  const { data } = await apiClient.get('/impuestos');
  return data;
}

export async function createImpuesto(payload: Partial<Impuesto>): Promise<ApiResponse<Impuesto>> {
  const { data } = await apiClient.post('/impuestos', payload);
  return data;
}

export async function getImpuesto(id: number): Promise<ApiResponse<Impuesto>> {
  const { data } = await apiClient.get(`/impuestos/${id}`);
  return data;
}

export async function updateImpuesto(id: number, payload: Partial<Impuesto>): Promise<ApiResponse<Impuesto>> {
  const { data } = await apiClient.put(`/impuestos/${id}`, payload);
  return data;
}

export async function deleteImpuesto(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/impuestos/${id}`);
  return data;
}

// ─── Grupos de Impuestos ─────────────────────────────────────────────────────

export async function getImpuestoGrupos(): Promise<ApiResponse<ImpuestoGpo[]>> {
  const { data } = await apiClient.get('/impuesto-grupos');
  return data;
}

export async function createImpuestoGrupo(payload: Partial<ImpuestoGpo>): Promise<ApiResponse<ImpuestoGpo>> {
  const { data } = await apiClient.post('/impuesto-grupos', payload);
  return data;
}

export async function getImpuestoGrupo(id: number): Promise<ApiResponse<ImpuestoGpo>> {
  const { data } = await apiClient.get(`/impuesto-grupos/${id}`);
  return data;
}

export async function updateImpuestoGrupo(id: number, payload: Partial<ImpuestoGpo>): Promise<ApiResponse<ImpuestoGpo>> {
  const { data } = await apiClient.put(`/impuesto-grupos/${id}`, payload);
  return data;
}

export async function deleteImpuestoGrupo(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/impuesto-grupos/${id}`);
  return data;
}

export async function attachImpuesto(grupoId: number, impuestoId: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.post(`/impuesto-grupos/${grupoId}/attach`, { impuesto_id: impuestoId });
  return data;
}

export async function detachImpuesto(grupoId: number, impuestoId: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.post(`/impuesto-grupos/${grupoId}/detach`, { impuesto_id: impuestoId });
  return data;
}

// ─── Almacenes ───────────────────────────────────────────────────────────────

export async function getAlmacenes(): Promise<ApiResponse<Almacen[]>> {
  const { data } = await apiClient.get('/almacenes');
  return data;
}

export async function createAlmacen(payload: Partial<Almacen>): Promise<ApiResponse<Almacen>> {
  const { data } = await apiClient.post('/almacenes', payload);
  return data;
}

export async function getAlmacen(id: number): Promise<ApiResponse<Almacen>> {
  const { data } = await apiClient.get(`/almacenes/${id}`);
  return data;
}

export async function updateAlmacen(id: number, payload: Partial<Almacen>): Promise<ApiResponse<Almacen>> {
  const { data } = await apiClient.put(`/almacenes/${id}`, payload);
  return data;
}

export async function deleteAlmacen(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/almacenes/${id}`);
  return data;
}

// ─── Cargas ──────────────────────────────────────────────────────────────────

export async function getCargas(params?: Record<string, unknown>): Promise<ApiResponse<Carga[]>> {
  const { data } = await apiClient.get('/cargas', { params });
  return data;
}

export async function createCarga(payload: Partial<Carga>): Promise<ApiResponse<Carga>> {
  const { data } = await apiClient.post('/cargas', payload);
  return data;
}

export async function getCarga(id: number): Promise<ApiResponse<Carga>> {
  const { data } = await apiClient.get(`/cargas/${id}`);
  return data;
}

export async function updateCargaEstatus(id: number, estatus: string): Promise<ApiResponse<Carga>> {
  const { data } = await apiClient.patch(`/cargas/${id}/estatus`, { estatus });
  return data;
}

// ─── Inventario ──────────────────────────────────────────────────────────────

export async function getInventarioByAlmacen(almacenId: number): Promise<ApiResponse<Inventario[]>> {
  const { data } = await apiClient.get(`/inventario/almacen/${almacenId}`);
  return data;
}

export async function getInventario(id: number): Promise<ApiResponse<Inventario>> {
  const { data } = await apiClient.get(`/inventario/${id}`);
  return data;
}

export async function ajustarStock(payload: {
  almacen_id: number;
  producto_id: number;
  cantidad: number;
  tipo: 'ENTRADA' | 'SALIDA';
  motivo?: string;
}): Promise<ApiResponse<Inventario>> {
  const { data } = await apiClient.post('/inventario/ajustar', payload);
  return data;
}

// ─── Clientes ────────────────────────────────────────────────────────────────

export async function getClientes(params?: Record<string, unknown>): Promise<ApiResponse<Cliente[]>> {
  const { data } = await apiClient.get('/clientes', { params });
  return data;
}

export async function createCliente(payload: Partial<Cliente>): Promise<ApiResponse<Cliente>> {
  const { data } = await apiClient.post('/clientes', payload);
  return data;
}

export async function getCliente(id: number): Promise<ApiResponse<Cliente>> {
  const { data } = await apiClient.get(`/clientes/${id}`);
  return data;
}

export async function updateCliente(id: number, payload: Partial<Cliente>): Promise<ApiResponse<Cliente>> {
  const { data } = await apiClient.put(`/clientes/${id}`, payload);
  return data;
}

export async function deleteCliente(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/clientes/${id}`);
  return data;
}

export async function searchClienteByRfc(rfc: string): Promise<ApiResponse<Cliente>> {
  const { data } = await apiClient.get('/clientes/search/rfc', { params: { rfc } });
  return data;
}

// ─── Ventas ──────────────────────────────────────────────────────────────────

export async function getVentas(params?: Record<string, unknown>): Promise<ApiResponse<Venta[]>> {
  const { data } = await apiClient.get('/ventas', { params });
  return data;
}

export async function createVenta(payload: Record<string, unknown>): Promise<ApiResponse<Venta>> {
  const { data } = await apiClient.post('/ventas', payload);
  return data;
}

export async function getVenta(id: number): Promise<ApiResponse<Venta>> {
  const { data } = await apiClient.get(`/ventas/${id}`);
  return data;
}

export async function getVentaTicket(id: number): Promise<Blob> {
  const { data } = await apiClient.get(`/ventas/${id}/ticket`, { responseType: 'blob' });
  return data;
}

// ─── Configuración ───────────────────────────────────────────────────────────

export async function getConfiguracion(): Promise<ApiResponse<Record<string, unknown>>> {
  const { data } = await apiClient.get('/configuracion');
  return data;
}

export async function updateConfiguracion(payload: Record<string, unknown>): Promise<ApiResponse<Record<string, unknown>>> {
  const { data } = await apiClient.put('/configuracion', payload);
  return data;
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export async function getDashboardResumen(): Promise<ApiResponse<DashboardResumen>> {
  const { data } = await apiClient.get('/dashboard/resumen');
  return data;
}

// ─── Reportes ────────────────────────────────────────────────────────────────

export async function getReporteVentasDiarias(params?: Record<string, unknown>): Promise<ApiResponse<unknown>> {
  const { data } = await apiClient.get('/reportes/ventas-diarias', { params });
  return data;
}

export async function getReporteInventarioBajo(): Promise<ApiResponse<Inventario[]>> {
  const { data } = await apiClient.get('/reportes/inventario-bajo');
  return data;
}

export async function getReporteCortesZ(params?: Record<string, unknown>): Promise<ApiResponse<unknown>> {
  const { data } = await apiClient.get('/reportes/cortes-z', { params });
  return data;
}

// ─── Usuarios ────────────────────────────────────────────────────────────────

export async function getUsuarios(): Promise<ApiResponse<User[]>> {
  const { data } = await apiClient.get('/usuarios');
  return data;
}

export async function createUsuario(payload: Partial<User> & { password?: string }): Promise<ApiResponse<User>> {
  const { data } = await apiClient.post('/usuarios', payload);
  return data;
}

export async function updateUsuario(id: number, payload: Partial<User> & { password?: string }): Promise<ApiResponse<User>> {
  const { data } = await apiClient.put(`/usuarios/${id}`, payload);
  return data;
}

export async function deleteUsuario(id: number): Promise<ApiResponse<null>> {
  const { data } = await apiClient.delete(`/usuarios/${id}`);
  return data;
}
