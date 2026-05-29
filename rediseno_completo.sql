-- ======================================================================
-- REDISEÑO COMPLETO - Base de Datos XIA (PostgreSQL)
-- Optimizado para ORM, escalable, alta concurrencia
-- Versión: 2.0
-- ======================================================================

-- ========================== SCHEMAS =================================
CREATE SCHEMA IF NOT EXISTS schema_xia_catalogs;
CREATE SCHEMA IF NOT EXISTS schema_xia_products;
CREATE SCHEMA IF NOT EXISTS schema_xia_taxes;
CREATE SCHEMA IF NOT EXISTS schema_xia_warehouse;
CREATE SCHEMA IF NOT EXISTS schema_xia_sales;
CREATE SCHEMA IF NOT EXISTS schema_xia_audit;

-- ======================================================================
-- 1. CATÁLOGOS MAESTROS  (schema_xia_catalogs)
-- Tablas de baja mutación, alta lectura. Ideales para caché.
-- ======================================================================

CREATE TABLE schema_xia_catalogs.marca (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    created_by      VARCHAR(50),
    updated_by      VARCHAR(50)
);
CREATE INDEX idx_marca_activo_nombre ON schema_xia_catalogs.marca (activo, nombre);

COMMENT ON TABLE schema_xia_catalogs.marca IS 'Catálogo de marcas de productos';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_catalogs.fabricante (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    created_by      VARCHAR(50),
    updated_by      VARCHAR(50)
);
CREATE INDEX idx_fabricante_activo_nombre ON schema_xia_catalogs.fabricante (activo, nombre);

COMMENT ON TABLE schema_xia_catalogs.fabricante IS 'Catálogo de fabricantes/proveedores';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_catalogs.segmento (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_segmento_activo_nombre ON schema_xia_catalogs.segmento (activo, nombre);

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_catalogs.presentacion (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_presentacion_activo_nombre ON schema_xia_catalogs.presentacion (activo, nombre);

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_catalogs.unidad_medida (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(100) NOT NULL,
    abreviatura     VARCHAR(10) NOT NULL UNIQUE,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_unidad_medida_activo ON schema_xia_catalogs.unidad_medida (activo);

COMMENT ON TABLE schema_xia_catalogs.unidad_medida IS 'Unidades de medida base (pza, kg, lt, m, caja)';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_catalogs.sub_unidad_medida (
    id                  SERIAL PRIMARY KEY,
    codigo              VARCHAR(20) NOT NULL UNIQUE,
    nombre              VARCHAR(100) NOT NULL,
    id_unidad_medida    INT NOT NULL REFERENCES schema_xia_catalogs.unidad_medida(id),
    factor_conversion   DECIMAL(10,4) NOT NULL,
    activo              BOOLEAN DEFAULT TRUE NOT NULL,
    created_at          TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at          TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_sub_unidad_fk ON schema_xia_catalogs.sub_unidad_medida (id_unidad_medida);
CREATE INDEX idx_sub_unidad_activo ON schema_xia_catalogs.sub_unidad_medida (activo, id_unidad_medida);

COMMENT ON TABLE schema_xia_catalogs.sub_unidad_medida IS 'Subunidades con factor de conversión (1 caja = 24 pzas)';

-- ======================================================================
-- 2. PRODUCTOS  (schema_xia_products)
-- ======================================================================

CREATE TABLE schema_xia_products.producto (
    id                      SERIAL PRIMARY KEY,
    codigo                  VARCHAR(30) NOT NULL UNIQUE,
    codigo_barras           VARCHAR(50) UNIQUE,
    nombre                  VARCHAR(250) NOT NULL,
    descripcion_corta       VARCHAR(100),
    descripcion_larga       TEXT,
    id_marca                INT REFERENCES schema_xia_catalogs.marca(id),
    id_fabricante           INT REFERENCES schema_xia_catalogs.fabricante(id),
    id_segmento             INT REFERENCES schema_xia_catalogs.segmento(id),
    id_presentacion         INT REFERENCES schema_xia_catalogs.presentacion(id),
    id_unidad_medida        INT NOT NULL REFERENCES schema_xia_catalogs.unidad_medida(id),
    id_sub_unidad_medida    INT REFERENCES schema_xia_catalogs.sub_unidad_medida(id),
    piezas_por_unidad       DECIMAL(10,2) DEFAULT 1,
    factor_conversion_1     DECIMAL(10,4),
    factor_conversion_2     DECIMAL(10,4),
    factor_conversion_3     DECIMAL(10,4),
    iva                     DOUBLE PRECISION DEFAULT 0,
    ieps                    DOUBLE PRECISION DEFAULT 0,
    stock_minimo            DECIMAL(10,2) DEFAULT 0,
    stock_maximo            DECIMAL(10,2) DEFAULT 0,
    existencia_actual       DECIMAL(10,2) DEFAULT 0,
    activo                  BOOLEAN DEFAULT TRUE NOT NULL,
    created_at              TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at              TIMESTAMP DEFAULT NOW() NOT NULL,
    created_by              VARCHAR(50),
    updated_by              VARCHAR(50)
);

-- Índices para búsquedas frecuentes
CREATE INDEX idx_producto_activo_nombre        ON schema_xia_products.producto (activo, nombre);
CREATE INDEX idx_producto_marca                ON schema_xia_products.producto (id_marca);
CREATE INDEX idx_producto_fabricante           ON schema_xia_products.producto (id_fabricante);
CREATE INDEX idx_producto_segmento             ON schema_xia_products.producto (id_segmento);
CREATE INDEX idx_producto_presentacion         ON schema_xia_products.producto (id_presentacion);
CREATE INDEX idx_producto_busqueda_combinada   ON schema_xia_products.producto (activo, id_marca, id_segmento);
CREATE INDEX idx_producto_unidad               ON schema_xia_products.producto (id_unidad_medida);

COMMENT ON TABLE schema_xia_products.producto IS 'Producto principal. Precios van en producto_precio (histórico). Imágenes en producto_imagen.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_products.producto_imagen (
    id              SERIAL PRIMARY KEY,
    id_producto     INT NOT NULL REFERENCES schema_xia_products.producto(id) ON DELETE CASCADE,
    url             VARCHAR(500) NOT NULL,
    descripcion     VARCHAR(250),
    orden           INT DEFAULT 0,
    principal       BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_imagen_producto_orden ON schema_xia_products.producto_imagen (id_producto, orden);
CREATE INDEX idx_imagen_producto_principal ON schema_xia_products.producto_imagen (id_producto, principal) WHERE principal = TRUE;

COMMENT ON TABLE schema_xia_products.producto_imagen IS 'URLs de imágenes en S3/MinIO/CDN. NO byte[] en BD.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_products.producto_precio (
    id                      SERIAL PRIMARY KEY,
    id_producto             INT NOT NULL REFERENCES schema_xia_products.producto(id) ON DELETE CASCADE,
    precio_costo            DECIMAL(12,4) NOT NULL,
    precio_venta            DECIMAL(12,4) NOT NULL,
    porcentaje_descuento    DECIMAL(5,2) DEFAULT 0,
    importe_descuento       DECIMAL(12,4) DEFAULT 0,
    fecha_inicio            DATE NOT NULL,
    fecha_fin               DATE,
    activo                  BOOLEAN DEFAULT TRUE NOT NULL,
    created_at              TIMESTAMP DEFAULT NOW() NOT NULL,
    created_by              VARCHAR(50)
);
CREATE INDEX idx_precio_producto_vigente ON schema_xia_products.producto_precio (id_producto, activo, fecha_inicio) WHERE activo = TRUE;
CREATE INDEX idx_precio_vigencia ON schema_xia_products.producto_precio (fecha_inicio, fecha_fin);
CREATE INDEX idx_precio_producto_fk ON schema_xia_products.producto_precio (id_producto);

COMMENT ON TABLE schema_xia_products.producto_precio IS 'Histórico de precios. El registro con activo=TRUE y fecha_fin=NULL es el vigente.';

-- ======================================================================
-- 3. IMPUESTOS  (schema_xia_taxes)
-- ======================================================================

CREATE TABLE schema_xia_taxes.impuesto (
    id              SERIAL PRIMARY KEY,
    tipo            VARCHAR(20) NOT NULL,
    clave           VARCHAR(10) NOT NULL UNIQUE,
    descripcion     VARCHAR(200),
    porcentaje      DECIMAL(6,4) NOT NULL,
    aplicacion      VARCHAR(20),
    activo          BOOLEAN DEFAULT TRUE NOT NULL
);
CREATE INDEX idx_impuesto_activo_tipo ON schema_xia_taxes.impuesto (activo, tipo);

COMMENT ON TABLE schema_xia_taxes.impuesto IS 'Impuestos individuales (IVA 16%, IEPS 8%, ISH, etc.)';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_taxes.impuesto_grupo (
    id              SERIAL PRIMARY KEY,
    nombre          VARCHAR(100) NOT NULL UNIQUE,
    descripcion     VARCHAR(250),
    activo          BOOLEAN DEFAULT TRUE NOT NULL
);

COMMENT ON TABLE schema_xia_taxes.impuesto_grupo IS 'Grupos de impuestos (ej: IVA+IEPS)';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_taxes.impuesto_grupo_detalle (
    id_impuesto_grupo   INT NOT NULL REFERENCES schema_xia_taxes.impuesto_grupo(id) ON DELETE CASCADE,
    id_impuesto         INT NOT NULL REFERENCES schema_xia_taxes.impuesto(id) ON DELETE CASCADE,
    orden               INT DEFAULT 1,
    PRIMARY KEY (id_impuesto_grupo, id_impuesto)
);

COMMENT ON TABLE schema_xia_taxes.impuesto_grupo_detalle IS 'Relación N:N Grupo↔Impuesto. PK compuesta evita duplicados.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_taxes.producto_impuesto (
    id_producto         INT NOT NULL REFERENCES schema_xia_products.producto(id) ON DELETE CASCADE,
    id_impuesto_grupo   INT NOT NULL REFERENCES schema_xia_taxes.impuesto_grupo(id) ON DELETE CASCADE,
    PRIMARY KEY (id_producto, id_impuesto_grupo)
);
CREATE INDEX idx_prod_impuesto_producto ON schema_xia_taxes.producto_impuesto (id_producto);
CREATE INDEX idx_prod_impuesto_grupo ON schema_xia_taxes.producto_impuesto (id_impuesto_grupo);

COMMENT ON TABLE schema_xia_taxes.producto_impuesto IS 'Asignación de grupo de impuestos a producto.';

-- ======================================================================
-- 4. ALMACENES E INVENTARIO  (schema_xia_warehouse)
-- ======================================================================

CREATE TABLE schema_xia_warehouse.almacen (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    direccion       VARCHAR(250),
    tipo            VARCHAR(30) DEFAULT 'GENERAL',
    es_default      BOOLEAN DEFAULT FALSE,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_almacen_activo ON schema_xia_warehouse.almacen (activo, nombre);

COMMENT ON TABLE schema_xia_warehouse.almacen IS 'Almacenes físicos. tipo: GENERAL, CONSIGNACION, TRANSITO, VIRTUAL';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_warehouse.almacen_usuario (
    id_almacen  INT NOT NULL REFERENCES schema_xia_warehouse.almacen(id) ON DELETE CASCADE,
    id_usuario  INT NOT NULL,
    id_grupo    INT,
    PRIMARY KEY (id_almacen, id_usuario)
);
CREATE INDEX idx_alm_usuario_usuario ON schema_xia_warehouse.almacen_usuario (id_usuario);

COMMENT ON TABLE schema_xia_warehouse.almacen_usuario IS 'Asignación de usuarios a almacenes. id_usuario → FK externa (Auth Service).';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_warehouse.carga (
    id                  SERIAL PRIMARY KEY,
    codigo              VARCHAR(30) NOT NULL UNIQUE,
    id_almacen_origen   INT REFERENCES schema_xia_warehouse.almacen(id),
    id_almacen_destino  INT NOT NULL REFERENCES schema_xia_warehouse.almacen(id),
    tipo_carga          VARCHAR(20) NOT NULL,
    fecha_carga         DATE NOT NULL,
    estatus             VARCHAR(20) DEFAULT 'PENDIENTE' NOT NULL,
    notas               TEXT,
    created_by          VARCHAR(50),
    created_at          TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at          TIMESTAMP DEFAULT NOW() NOT NULL,
    CONSTRAINT chk_carga_estatus CHECK (estatus IN ('PENDIENTE', 'EN_PROCESO', 'COMPLETADO', 'CANCELADO')),
    CONSTRAINT chk_carga_tipo CHECK (tipo_carga IN ('ENTRADA', 'SALIDA', 'TRANSFERENCIA', 'AJUSTE'))
);
CREATE INDEX idx_carga_destino_estatus  ON schema_xia_warehouse.carga (id_almacen_destino, estatus);
CREATE INDEX idx_carga_fecha            ON schema_xia_warehouse.carga (fecha_carga);
CREATE INDEX idx_carga_tipo_estatus     ON schema_xia_warehouse.carga (tipo_carga, estatus);

COMMENT ON TABLE schema_xia_warehouse.carga IS 'Encabezado de movimiento de almacén.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_warehouse.carga_detalle (
    id                  SERIAL PRIMARY KEY,
    id_carga            INT NOT NULL REFERENCES schema_xia_warehouse.carga(id) ON DELETE CASCADE,
    id_producto         INT NOT NULL REFERENCES schema_xia_products.producto(id),
    cantidad            DECIMAL(10,2) NOT NULL,
    precio_unitario     DECIMAL(12,4),
    stock_inicial       DECIMAL(10,2),
    stock_final         DECIMAL(10,2),
    CONSTRAINT uq_carga_producto UNIQUE (id_carga, id_producto)
);
CREATE INDEX idx_carga_detalle_producto ON schema_xia_warehouse.carga_detalle (id_producto);

COMMENT ON TABLE schema_xia_warehouse.carga_detalle IS 'Líneas de movimiento de almacén. UNIQUE(id_carga, id_producto).';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_warehouse.carga_lote (
    id                  SERIAL PRIMARY KEY,
    id_carga_detalle    INT NOT NULL REFERENCES schema_xia_warehouse.carga_detalle(id) ON DELETE CASCADE,
    lote                VARCHAR(50) NOT NULL,
    cantidad            DECIMAL(10,2) NOT NULL,
    fecha_caducidad     DATE,
    ubicacion           VARCHAR(50),
    CONSTRAINT uq_carga_detalle_lote UNIQUE (id_carga_detalle, lote)
);
CREATE INDEX idx_carga_lote_caducidad ON schema_xia_warehouse.carga_lote (fecha_caducidad);
CREATE INDEX idx_carga_lote_lote ON schema_xia_warehouse.carga_lote (lote);

COMMENT ON TABLE schema_xia_warehouse.carga_lote IS 'Lotes de una línea de carga. Hereda producto vía carga_detalle.';

-- --------------------------------------------------------------------


CREATE TABLE schema_xia_warehouse.inventario (
    id_producto         INT NOT NULL REFERENCES schema_xia_products.producto(id),
    id_almacen          INT NOT NULL REFERENCES schema_xia_warehouse.almacen(id),
    stock_actual        DECIMAL(10,2) DEFAULT 0,
    stock_comprometido  DECIMAL(10,2) DEFAULT 0,
    stock_disponible    DECIMAL(10,2) DEFAULT 0,
    updated_at          TIMESTAMP DEFAULT NOW() NOT NULL,
    PRIMARY KEY (id_producto, id_almacen)
);
CREATE INDEX idx_inventario_almacen ON schema_xia_warehouse.inventario (id_almacen);
CREATE INDEX idx_inventario_bajo_stock ON schema_xia_warehouse.inventario (stock_disponible) WHERE stock_disponible < 10;

COMMENT ON TABLE schema_xia_warehouse.inventario IS 'Stock en tiempo real por producto/almacén. Desnormalizado para consultas rápidas.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_warehouse.inventario_lote (
    id              SERIAL PRIMARY KEY,
    id_producto     INT NOT NULL REFERENCES schema_xia_products.producto(id),
    id_almacen      INT NOT NULL REFERENCES schema_xia_warehouse.almacen(id),
    lote            VARCHAR(50) NOT NULL,
    cantidad        DECIMAL(10,2) NOT NULL,
    fecha_caducidad DATE,
    ubicacion       VARCHAR(50),
    CONSTRAINT uq_inventario_lote UNIQUE (id_producto, id_almacen, lote)
);
CREATE INDEX idx_inv_lote_caducidad ON schema_xia_warehouse.inventario_lote (fecha_caducidad);
CREATE INDEX idx_inv_lote_producto ON schema_xia_warehouse.inventario_lote (id_producto);

COMMENT ON TABLE schema_xia_warehouse.inventario_lote IS 'Trazabilidad completa de lotes por producto/almacén.';

-- ======================================================================
-- 5. VENTAS  (schema_xia_sales)
-- ======================================================================

CREATE TABLE schema_xia_sales.cliente (
    id              SERIAL PRIMARY KEY,
    codigo          VARCHAR(30) UNIQUE,
    nombre          VARCHAR(250) NOT NULL,
    rfc             VARCHAR(13) UNIQUE,
    telefono        VARCHAR(20),
    email           VARCHAR(100),
    direccion       TEXT,
    activo          BOOLEAN DEFAULT TRUE NOT NULL,
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    updated_at      TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE INDEX idx_cliente_activo_nombre ON schema_xia_sales.cliente (activo, nombre);

COMMENT ON TABLE schema_xia_sales.cliente IS 'Clientes para ventas. RFC único (México).';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_sales.venta (
    id              BIGSERIAL PRIMARY KEY,
    folio           VARCHAR(30) NOT NULL UNIQUE,
    id_cliente      INT REFERENCES schema_xia_sales.cliente(id),
    id_almacen      INT NOT NULL REFERENCES schema_xia_warehouse.almacen(id),
    fecha           TIMESTAMP DEFAULT NOW() NOT NULL,
    subtotal        DECIMAL(12,4) NOT NULL,
    descuento       DECIMAL(12,4) DEFAULT 0,
    impuesto_total  DECIMAL(12,4) DEFAULT 0,
    total           DECIMAL(12,4) NOT NULL,
    estatus         VARCHAR(20) DEFAULT 'COMPLETADA' NOT NULL,
    created_by      VARCHAR(50),
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL,
    CONSTRAINT chk_venta_estatus CHECK (estatus IN ('COMPLETADA', 'CANCELADA', 'DEVOLUCION'))
);
CREATE INDEX idx_venta_fecha              ON schema_xia_sales.venta (fecha);
CREATE INDEX idx_venta_cliente_fecha       ON schema_xia_sales.venta (id_cliente, fecha);
CREATE INDEX idx_venta_almacen_fecha       ON schema_xia_sales.venta (id_almacen, fecha);
CREATE INDEX idx_venta_estatus_fecha       ON schema_xia_sales.venta (estatus, fecha);

COMMENT ON TABLE schema_xia_sales.venta IS 'Encabezado de ventas. BIGSERIAL para alto volumen. Particionar por año/mes.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_sales.venta_detalle (
    id                  BIGSERIAL PRIMARY KEY,
    id_venta            BIGINT NOT NULL REFERENCES schema_xia_sales.venta(id) ON DELETE CASCADE,
    id_producto         INT NOT NULL REFERENCES schema_xia_products.producto(id),
    cantidad            DECIMAL(10,2) NOT NULL,
    precio_unitario     DECIMAL(12,4) NOT NULL,
    descuento           DECIMAL(12,4) DEFAULT 0,
    impuesto            DECIMAL(12,4) DEFAULT 0,
    subtotal            DECIMAL(12,4) NOT NULL,
    lote                VARCHAR(50)
);
CREATE INDEX idx_venta_detalle_venta    ON schema_xia_sales.venta_detalle (id_venta);
CREATE INDEX idx_venta_detalle_producto ON schema_xia_sales.venta_detalle (id_producto);
CREATE INDEX idx_venta_detalle_lote     ON schema_xia_sales.venta_detalle (id_producto, lote);

COMMENT ON TABLE schema_xia_sales.venta_detalle IS 'Líneas de venta con trazabilidad de lote. BIGSERIAL.';

-- ======================================================================
-- 6. ESCALABILIDAD - Vistas Materializadas
-- ======================================================================

CREATE MATERIALIZED VIEW schema_xia_products.producto_catalogo_mview AS
SELECT
    p.id                    AS id_producto,
    p.codigo,
    p.codigo_barras,
    p.nombre,
    p.descripcion_corta,
    m.nombre                AS marca_nombre,
    f.nombre                AS fabricante_nombre,
    s.nombre                AS segmento_nombre,
    pr.nombre               AS presentacion_nombre,
    u.abreviatura           AS unidad_abreviatura,
    pp.precio_venta,
    p.iva,
    p.ieps,
    COALESCE(SUM(i.stock_disponible), 0) AS stock_global,
    pi_min.url              AS imagen_principal,
    p.activo,
    p.updated_at
FROM schema_xia_products.producto p
LEFT JOIN schema_xia_catalogs.marca m          ON p.id_marca = m.id
LEFT JOIN schema_xia_catalogs.fabricante f     ON p.id_fabricante = f.id
LEFT JOIN schema_xia_catalogs.segmento s       ON p.id_segmento = s.id
LEFT JOIN schema_xia_catalogs.presentacion pr  ON p.id_presentacion = pr.id
LEFT JOIN schema_xia_catalogs.unidad_medida u  ON p.id_unidad_medida = u.id
LEFT JOIN schema_xia_products.producto_precio pp ON p.id = pp.id_producto 
    AND pp.activo = TRUE AND pp.fecha_fin IS NULL
LEFT JOIN schema_xia_products.producto_imagen pi_min ON p.id = pi_min.id_producto 
    AND pi_min.principal = TRUE
LEFT JOIN schema_xia_warehouse.inventario i    ON p.id = i.id_producto
GROUP BY p.id, m.nombre, f.nombre, s.nombre, pr.nombre, u.abreviatura, pp.precio_venta, pi_min.url;

CREATE UNIQUE INDEX idx_mview_producto ON schema_xia_products.producto_catalogo_mview (id_producto);
CREATE INDEX idx_mview_activo_nombre   ON schema_xia_products.producto_catalogo_mview (activo, nombre);
CREATE INDEX idx_mview_barras          ON schema_xia_products.producto_catalogo_mview (codigo_barras) WHERE codigo_barras IS NOT NULL;

COMMENT ON MATERIALIZED VIEW schema_xia_products.producto_catalogo_mview IS 
'Vista materializada para búsqueda rápida de productos sin 7 JOINs. Refrescar con REFRESH MATERIALIZED VIEW CONCURRENTLY.';

-- ======================================================================
-- 7. ESCALABILIDAD - Contadores precalculados
-- ======================================================================

CREATE TABLE schema_xia_warehouse.inventario_contador (
    id_almacen              INT PRIMARY KEY REFERENCES schema_xia_warehouse.almacen(id),
    total_productos         INT DEFAULT 0,
    total_piezas            DECIMAL(14,2) DEFAULT 0,
    productos_bajo_minimo   INT DEFAULT 0,
    valor_inventario        DECIMAL(16,2) DEFAULT 0,
    updated_at              TIMESTAMP DEFAULT NOW() NOT NULL
);

COMMENT ON TABLE schema_xia_warehouse.inventario_contador IS 'Contadores de inventario precalculados. Se actualizan con trigger.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_sales.venta_contador_diario (
    fecha               DATE NOT NULL,
    id_almacen          INT NOT NULL REFERENCES schema_xia_warehouse.almacen(id),
    total_ventas        INT DEFAULT 0,
    total_importe       DECIMAL(16,2) DEFAULT 0,
    total_cancelaciones INT DEFAULT 0,
    PRIMARY KEY (fecha, id_almacen)
);
CREATE INDEX idx_venta_contador_fecha ON schema_xia_sales.venta_contador_diario (fecha);

COMMENT ON TABLE schema_xia_sales.venta_contador_diario IS 'Resumen diario de ventas por almacén. Incremento atómico.';

-- ======================================================================
-- 8. ESCALABILIDAD - Auditoría y Eventos
-- ======================================================================

CREATE TABLE schema_xia_audit.auditoria_cambio (
    id              BIGSERIAL,
    tabla           VARCHAR(50) NOT NULL,
    id_registro     INT NOT NULL,
    operacion       VARCHAR(10) NOT NULL,
    campo           VARCHAR(50),
    valor_anterior  TEXT,
    valor_nuevo     TEXT,
    usuario         VARCHAR(50),
    ip              VARCHAR(45),
    created_at      TIMESTAMP DEFAULT NOW() NOT NULL
) PARTITION BY RANGE (created_at);

CREATE INDEX idx_auditoria_tabla_registro ON schema_xia_audit.auditoria_cambio (tabla, id_registro);
CREATE INDEX idx_auditoria_fecha ON schema_xia_audit.auditoria_cambio (created_at);
CREATE INDEX idx_auditoria_usuario ON schema_xia_audit.auditoria_cambio (usuario, created_at);

COMMENT ON TABLE schema_xia_audit.auditoria_cambio IS 'Auditoría de cambios. Partición por mes. Se llena con triggers o Debezium.';

-- Crear particiones iniciales de auditoría (3 meses)
CREATE TABLE schema_xia_audit.auditoria_cambio_2026_05 PARTITION OF schema_xia_audit.auditoria_cambio
FOR VALUES FROM ('2026-05-01') TO ('2026-06-01');
CREATE TABLE schema_xia_audit.auditoria_cambio_2026_06 PARTITION OF schema_xia_audit.auditoria_cambio
FOR VALUES FROM ('2026-06-01') TO ('2026-07-01');
CREATE TABLE schema_xia_audit.auditoria_cambio_2026_07 PARTITION OF schema_xia_audit.auditoria_cambio
FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_audit.outbox_evento (
    id                  BIGSERIAL PRIMARY KEY,
    aggregate_type      VARCHAR(50) NOT NULL,
    aggregate_id        VARCHAR(50) NOT NULL,
    event_type          VARCHAR(50) NOT NULL,
    payload             JSONB NOT NULL,
    created_at          TIMESTAMP DEFAULT NOW() NOT NULL,
    procesado           BOOLEAN DEFAULT FALSE NOT NULL
);
CREATE INDEX idx_outbox_pendientes ON schema_xia_audit.outbox_evento (procesado, created_at) WHERE procesado = FALSE;
CREATE INDEX idx_outbox_aggregate ON schema_xia_audit.outbox_evento (aggregate_type, aggregate_id);

COMMENT ON TABLE schema_xia_audit.outbox_evento IS 'Transactional Outbox. Garantiza entrega de eventos incluso si el broker falla.';

-- ======================================================================
-- 9. ESCALABILIDAD - Archivo histórico
-- ======================================================================

CREATE TABLE schema_xia_warehouse.carga_archivo (
    id                  INT PRIMARY KEY,
    codigo              VARCHAR(30) NOT NULL,
    id_almacen_origen   INT,
    id_almacen_destino  INT NOT NULL,
    tipo_carga          VARCHAR(20) NOT NULL,
    fecha_carga         DATE NOT NULL,
    estatus             VARCHAR(20) NOT NULL,
    notas               TEXT,
    created_by          VARCHAR(50),
    created_at          TIMESTAMP NOT NULL
);
CREATE INDEX idx_carga_archivo_fecha ON schema_xia_warehouse.carga_archivo (fecha_carga);

COMMENT ON TABLE schema_xia_warehouse.carga_archivo IS 'Cargas históricas (>90 días). Se archivan con job nocturno.';

-- --------------------------------------------------------------------

CREATE TABLE schema_xia_sales.venta_archivo (
    id              BIGINT PRIMARY KEY,
    folio           VARCHAR(30) NOT NULL,
    id_cliente      INT,
    id_almacen      INT NOT NULL,
    fecha           TIMESTAMP NOT NULL,
    total           DECIMAL(12,4) NOT NULL,
    estatus         VARCHAR(20) NOT NULL
);
CREATE INDEX idx_venta_archivo_fecha ON schema_xia_sales.venta_archivo (fecha);

COMMENT ON TABLE schema_xia_sales.venta_archivo IS 'Ventas históricas (>6 meses). Partición por año.';

-- ======================================================================
-- 10. CONFIGURACIÓN DEL SISTEMA
-- ======================================================================

CREATE TABLE IF NOT EXISTS schema_xia_catalogs.configuracion (
    clave       VARCHAR(100) PRIMARY KEY,
    valor       TEXT NOT NULL,
    tipo        VARCHAR(20) DEFAULT 'STRING',
    descripcion VARCHAR(250),
    updated_at  TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Datos semilla de configuración
INSERT INTO schema_xia_catalogs.configuracion (clave, valor, tipo, descripcion) VALUES
('impuesto_default_iva', '16.0000', 'DECIMAL', 'IVA por defecto para nuevos productos'),
('impuesto_default_ieps', '0.0000', 'DECIMAL', 'IEPS por defecto'),
('almacen_default_id', '1', 'INT', 'ID del almacén por defecto para cargas'),
('stock_minimo_default', '5', 'INT', 'Stock mínimo por defecto para alertas'),
('max_resultados_busqueda', '100', 'INT', 'Límite de resultados en búsquedas API')
ON CONFLICT (clave) DO NOTHING;

-- ======================================================================
-- 11. FUNCIONES Y TRIGGERS
-- ======================================================================

-- 11.1 Trigger: actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION fn_update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE
    tbl TEXT;
    sch TEXT;
BEGIN
    FOR sch, tbl IN
        SELECT table_schema, table_name
        FROM information_schema.tables
        WHERE table_schema LIKE 'schema_xia_%'
          AND table_type = 'BASE TABLE'
          AND table_name NOT IN ('inventario_contador', 'venta_contador_diario', 
                                 'auditoria_cambio', 'outbox_evento', 
                                 'carga_archivo', 'venta_archivo', 'configuracion')
    LOOP
        EXECUTE format(
            'CREATE TRIGGER trg_%s_%s_updated_at 
             BEFORE UPDATE ON %I.%I 
             FOR EACH ROW EXECUTE FUNCTION fn_update_timestamp()',
            sch, tbl, sch, tbl
        );
    END LOOP;
END;
$$;

-- 11.2 Trigger: actualizar contador de inventario
CREATE OR REPLACE FUNCTION fn_actualizar_contador_inventario()
RETURNS TRIGGER AS $$
DECLARE
    v_id_almacen INT;
BEGIN
    v_id_almacen := COALESCE(NEW.id_almacen, OLD.id_almacen);
    
    INSERT INTO schema_xia_warehouse.inventario_contador (id_almacen, total_productos, total_piezas, 
        productos_bajo_minimo, valor_inventario, updated_at)
    SELECT
        inv.id_almacen,
        COUNT(*) FILTER (WHERE inv.stock_disponible > 0),
        COALESCE(SUM(inv.stock_disponible), 0),
        COUNT(*) FILTER (WHERE inv.stock_disponible <= p.stock_minimo AND inv.stock_disponible > 0),
        COALESCE(SUM(inv.stock_disponible * pp.precio_costo), 0),
        NOW()
    FROM schema_xia_warehouse.inventario inv
    JOIN schema_xia_products.producto p ON inv.id_producto = p.id
    LEFT JOIN schema_xia_products.producto_precio pp ON p.id = pp.id_producto 
        AND pp.activo = TRUE AND pp.fecha_fin IS NULL
    WHERE inv.id_almacen = v_id_almacen
    GROUP BY inv.id_almacen
    ON CONFLICT (id_almacen) DO UPDATE SET
        total_productos = EXCLUDED.total_productos,
        total_piezas = EXCLUDED.total_piezas,
        productos_bajo_minimo = EXCLUDED.productos_bajo_minimo,
        valor_inventario = EXCLUDED.valor_inventario,
        updated_at = NOW();
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_inventario_contador
AFTER INSERT OR UPDATE OR DELETE ON schema_xia_warehouse.inventario
FOR EACH ROW EXECUTE FUNCTION fn_actualizar_contador_inventario();

-- 11.3 Trigger: actualizar contador diario de ventas
CREATE OR REPLACE FUNCTION fn_actualizar_contador_ventas()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO schema_xia_sales.venta_contador_diario (fecha, id_almacen, total_ventas, total_importe, total_cancelaciones)
    VALUES (
        NEW.fecha::DATE,
        NEW.id_almacen,
        CASE WHEN NEW.estatus = 'COMPLETADA' THEN 1 ELSE 0 END,
        CASE WHEN NEW.estatus = 'COMPLETADA' THEN NEW.total ELSE 0 END,
        CASE WHEN NEW.estatus = 'CANCELADA' THEN 1 ELSE 0 END
    )
    ON CONFLICT (fecha, id_almacen) DO UPDATE SET
        total_ventas = venta_contador_diario.total_ventas + 
            CASE WHEN NEW.estatus = 'COMPLETADA' THEN 1 ELSE 0 END,
        total_importe = venta_contador_diario.total_importe + 
            CASE WHEN NEW.estatus = 'COMPLETADA' THEN NEW.total ELSE 0 END,
        total_cancelaciones = venta_contador_diario.total_cancelaciones + 
            CASE WHEN NEW.estatus = 'CANCELADA' THEN 1 ELSE 0 END;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_venta_contador
AFTER INSERT ON schema_xia_sales.venta
FOR EACH ROW EXECUTE FUNCTION fn_actualizar_contador_ventas();

-- ======================================================================
-- 12. PROCEDIMIENTOS DE MANTENIMIENTO
-- ======================================================================

-- Refrescar vista materializada de productos
-- Ejecutar cada 60s o con trigger
CREATE OR REPLACE PROCEDURE sp_refrescar_producto_mview()
LANGUAGE SQL AS $$
    REFRESH MATERIALIZED VIEW CONCURRENTLY schema_xia_products.producto_catalogo_mview;
$$;

COMMENT ON PROCEDURE sp_refrescar_producto_mview() IS 'Refresca la vista materializada de productos. Ejecutar con pg_cron cada 60s.';

-- Archivar cargas completadas/canceladas con más de 90 días
CREATE OR REPLACE PROCEDURE sp_archivar_cargas()
LANGUAGE SQL AS $$
    WITH movidas AS (
        DELETE FROM schema_xia_warehouse.carga
        WHERE estatus IN ('COMPLETADO', 'CANCELADO')
          AND fecha_carga < NOW() - INTERVAL '90 days'
        RETURNING *
    )
    INSERT INTO schema_xia_warehouse.carga_archivo 
    SELECT * FROM movidas;
$$;

-- Archivar ventas con más de 6 meses
CREATE OR REPLACE PROCEDURE sp_archivar_ventas()
LANGUAGE SQL AS $$
    WITH movidas AS (
        DELETE FROM schema_xia_sales.venta
        WHERE fecha < NOW() - INTERVAL '6 months'
        RETURNING *
    )
    INSERT INTO schema_xia_sales.venta_archivo 
    SELECT * FROM movidas;
$$;

-- ======================================================================
-- DATOS SEMILLA MÍNIMOS
-- ======================================================================

-- Unidad de medida base
INSERT INTO schema_xia_catalogs.unidad_medida (codigo, nombre, abreviatura) VALUES
('PZA', 'Pieza', 'pza'),
('KG',  'Kilogramo', 'kg'),
('LT',  'Litro', 'lt'),
('M',   'Metro', 'm'),
('CJA', 'Caja', 'cja')
ON CONFLICT (codigo) DO NOTHING;

-- Almacén default
INSERT INTO schema_xia_warehouse.almacen (codigo, nombre, tipo, es_default) VALUES
('ALM01', 'Almacén Principal', 'GENERAL', TRUE)
ON CONFLICT (codigo) DO NOTHING;

-- Impuestos base (México)
INSERT INTO schema_xia_taxes.impuesto (tipo, clave, descripcion, porcentaje, aplicacion) VALUES
('IVA', 'IVA16', 'IVA 16%', 16.0000, 'TASA'),
('IVA', 'IVA0',  'IVA 0%',  0.0000,  'TASA'),
('IEPS', 'IEPS8', 'IEPS 8%', 8.0000, 'TASA')
ON CONFLICT (clave) DO NOTHING;

-- ======================================================================
-- FIN DEL SCRIPT
-- ======================================================================
