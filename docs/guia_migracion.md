# GUÍA DE MIGRACIÓN: Base de Datos XIA (Rediseño)

## 🎯 OBJETIVOS DEL REDISEÑO

| Objetivo | Cómo se logró |
|----------|---------------|
| **ORM-friendly** | FK reales con índices, PK compuestas en N:N, sin IDs artificiales innecesarios |
| **Consultas rápidas** | Índices compuestos para filtros comunes, tabla `inventario` desnormalizada, particionamiento en ventas |
| **Escalable** | 5 schemas independientes, bigint en tablas de alto volumen, estrategia de partición |
| **Trazabilidad** | Lotes con ubicación + caducidad en todas las tablas de inventario |
| **Histórico** | Precios con vigencia, cargas con estados, auditoría completa |
| **Mantenible** | Estados VARCHAR (no ints mágicos), timestamps en toda tabla, created_by/updated_by |

---

## 📊 CAMBIOS ESTRUCTURA POR ESTRUCTURA

### 1. CATÁLOGOS (marca, fabricante, segmento, presentacion, unidad, subunidad)

| Antes | Ahora | Motivo |
|-------|-------|--------|
| `s_control int` | `activo boolean` | Legibilidad, 1 byte vs 4 bytes |
| `s_fecha Date` | `created_at timestamp` + `updated_at timestamp` | Auditoría completa (creación y modificación) |
| `s_usuario String` | `created_by` + `updated_by` | Trazabilidad de quién creó y quién modificó |
| Sin índices | Índices en `(activo, nombre)` | Las consultas siempre filtran activos=true |
| Sin `unique` en código | `codigo unique` | Integridad de datos, evita duplicados |

### 2. PRODUCTO → la tabla más crítica

| Antes | Ahora | Motivo |
|-------|-------|--------|
| Precios en la misma tabla | Precios en `producto_precio` (histórico) | **Una sola fuente de verdad**, historial de cambios |
| `produc_iva double` | `iva double` (nombres limpios) | Convención estándar |
| Sin FK declaradas | FK reales con índices | JPA puede usar @ManyToOne, queries con JOIN eficientes |
| `existencia double` | `existencia_actual` + tabla `inventario` | Stock desnormalizado para consulta rápida |
| Sin índice en `(activo, id_marca, id_segmento)` | Índice compuesto | Filtro combinado más frecuente en el admin |

### 3. IMÁGENES

| Antes | Ahora | Motivo |
|-------|-------|--------|
| `imagen byte[]` en BD | `url varchar(500)` | **NUNCA guardar imágenes en BD**. Se satura el almacenamiento, backups enormes, lentitud. Usar S3/MinIO + CDN. |
| Sin orden | `orden int` + `principal boolean` | Galería ordenada, portada del producto |

### 4. PRECIOS

| Antes | Ahora | Motivo |
|-------|-------|--------|
| Solo un registro por producto | Histórico con `fecha_inicio`/`fecha_fin` | Auditoría de cambios de precio, reportes de inflación |
| Sin `unique` producto+vigencia | Índice `(id_producto, activo, fecha_inicio)` | Búsqueda O(log n) del precio vigente |

### 5. IMPUESTOS

| Antes | Ahora | Motivo |
|-------|-------|--------|
| `id` artificial en tablas N:N | PK compuesta `(id_grupo, id_impuesto)` | **Integridad**: imposible insertar duplicados |
| Sin UNIQUE | UNIQUE en la PK compuesta | Previene datos sucios sin código extra |
| `flag int` en impuesto_gpo_rel | Eliminado | Campo sin uso claro |

### 6. ALMACENES Y CARGAS

| Antes | Ahora | Motivo |
|-------|-------|--------|
| `status_carga String` sin restricción | `estatus varchar(20)` con valores fijos | Flujo de trabajo claro: PENDIENTE→EN_PROCESO→COMPLETADO/CANCELADO |
| `almcargastock` referencia directo a producto | `carga_lote` hereda producto vía `carga_detalle` | **No se puede insertar stock sin detalle de carga**. Integridad referencial en cascada. |
| Sin stock_inicial/final en carga_detalle | `stock_inicial` + `stock_final` | Auditoría de cuánto había antes y después del movimiento |
| Sin tabla de inventario en tiempo real | Nueva tabla `inventario` | JOIN masivo cada vez que se consulta stock → ahora es 1 SELECT simple |
| Sin inventario por lote | Nueva tabla `inventario_lote` | Trazabilidad: ¿cuántas piezas del lote X quedan en almacén Y? |

### 7. NUEVAS TABLAS (microservicio :9082)

| Tabla | Propósito |
|-------|-----------|
| `cliente` | Registro de clientes con RFC, contacto |
| `venta` | Encabezado de ventas (bigint, preparado para millones) |
| `venta_detalle` | Líneas de venta con trazabilidad de lote |
| `configuracion` | Parámetros del sistema (impuestos default, almacén default, etc.) |

---

## 📈 PLAN DE MIGRACIÓN (Fases)

### Fase 0: Preparación
```
1. Hacer backup completo de la BD actual
2. Crear los 5 schemas nuevos
3. Ejecutar DDL del nuevo diseño
```

### Fase 1: Migrar catálogos (sin downtime)
```
4. Migrar marca, fabricante, segmento, presentacion, unidad, subunidad
5. Verificar integridad (mismo número de registros)
6. Apuntar endpoints de catálogos a nuevas tablas
```

### Fase 2: Migrar productos (ventana corta)
```
7. Migrar producto, producto_imagen (convirtiendo byte[] a archivos)
8. Migrar producto_precio (un registro con fecha_inicio = hoy)
9. Apuntar endpoints de productos a nuevas tablas
```

### Fase 3: Migrar impuestos (ventana corta)
```
10. Migrar impuesto, impuesto_grupo, y tablas N:N (con UNIQUE)
11. Verificar que no haya duplicados en la migración
```

### Fase 4: Migrar almacenes e inventario (puede requerir downtime)
```
12. Migrar almacen, almacen_usuario
13. Migrar carga, carga_detalle, carga_lote
14. Recalcular inventario e inventario_lote desde los movimientos históricos
```

### Fase 5: Activar ventas (nuevo desarrollo)
```
15. Implementar microservicio :9082 con las nuevas tablas
16. Pruebas de integración con frontends PV y Admin
```

---

## 🔧 ÍNDICES CRÍTICOS (RESUMEN)

```sql
-- Consulta más frecuente: productos activos de una marca en un segmento
CREATE INDEX idx_producto_busqueda ON producto(activo, id_marca, id_segmento);

-- Precio vigente de un producto
CREATE INDEX idx_precio_vigente ON producto_precio(id_producto, activo, fecha_inicio);

-- Cargas pendientes de un almacén
CREATE INDEX idx_carga_pendiente ON carga(id_almacen_destino, estatus);

-- Ventas del día por almacén
CREATE INDEX idx_venta_diaria ON venta(id_almacen, fecha);

-- Stock bajo para reorden
CREATE INDEX idx_inventario_bajo ON inventario(stock_disponible) WHERE stock_disponible < stock_minimo;

-- Trazabilidad de lote
CREATE INDEX idx_lote_trazabilidad ON inventario_lote(lote, id_producto);
```

---

## ⚠️ NOTAS IMPORTANTES PARA ORM (JPA/Hibernate)

1. **@ManyToOne en todas las FK**: producto → marca, fabricante, segmento, presentacion, unidad, subunidad
2. **@OneToMany**: producto → producto_imagen, producto_precio, producto_impuesto
3. **@ManyToMany con @JoinTable**: impuesto_grupo ↔ impuesto (vía impuesto_grupo_detalle)
4. **@EmbeddedId en tablas N:N**: usar PK compuesta, no ID artificial
5. **FetchType.LAZY por defecto**: para evitar N+1. Usar @EntityGraph o JOIN FETCH donde se necesite EAGER
6. **@DynamicUpdate**: para que Hibernate solo actualice columnas modificadas
7. **@BatchSize(size=50)**: en colecciones @OneToMany para optimizar consultas
8. **@SQLDelete**: en lugar de DELETE físico, hacer UPDATE activo=false
9. **@Where(clause="activo=true")**: filtrar automáticamente registros activos
