-- ======================================================================
-- REDISEÑO COMPLETO - Base de Datos XIA (MySQL / MariaDB)
-- Optimizado para ORM, escalable, alta concurrencia
-- ======================================================================

-- ========================== SCHEMAS (Databases) ===========================
CREATE DATABASE IF NOT EXISTS xia_catalogs   CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS xia_products   CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS xia_taxes      CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS xia_warehouse  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS xia_sales      CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS xia_audit      CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ======================================================================
-- 1. CATÁLOGOS MAESTROS  (xia_catalogs)
-- ======================================================================

USE xia_catalogs;

CREATE TABLE marca (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    created_by      VARCHAR(50),
    updated_by      VARCHAR(50),
    INDEX idx_marca_activo_nombre (activo, nombre)
) ENGINE=InnoDB COMMENT='Catálogo de marcas de productos';

CREATE TABLE fabricante (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    created_by      VARCHAR(50),
    updated_by      VARCHAR(50),
    INDEX idx_fabricante_activo_nombre (activo, nombre)
) ENGINE=InnoDB COMMENT='Catálogo de fabricantes/proveedores';

CREATE TABLE segmento (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    INDEX idx_segmento_activo_nombre (activo, nombre)
) ENGINE=InnoDB COMMENT='Catálogo de segmentos';

CREATE TABLE presentacion (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    INDEX idx_presentacion_activo_nombre (activo, nombre)
) ENGINE=InnoDB COMMENT='Catálogo de presentaciones';

CREATE TABLE unidad_medida (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(100) NOT NULL,
    abreviatura     VARCHAR(10) NOT NULL UNIQUE,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    INDEX idx_unidad_medida_activo (activo)
) ENGINE=InnoDB COMMENT='Unidades de medida base (pza, kg, lt, m, caja)';

CREATE TABLE sub_unidad_medida (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    codigo              VARCHAR(20) NOT NULL UNIQUE,
    nombre              VARCHAR(100) NOT NULL,
    id_unidad_medida    INT NOT NULL,
    factor_conversion   DECIMAL(10,4) NOT NULL,
    activo              TINYINT(1) DEFAULT 1 NOT NULL,
    created_at          DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at          DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (id_unidad_medida) REFERENCES unidad_medida(id),
    INDEX idx_sub_unidad_fk (id_unidad_medida),
    INDEX idx_sub_unidad_activo (activo, id_unidad_medida)
) ENGINE=InnoDB COMMENT='Subunidades con factor de conversión (1 caja = 24 pzas)';

-- ======================================================================
-- 2. PRODUCTOS  (xia_products)
-- ======================================================================

USE xia_products;

CREATE TABLE producto (
    id                      INT AUTO_INCREMENT PRIMARY KEY,
    codigo                  VARCHAR(30) NOT NULL UNIQUE,
    codigo_barras           VARCHAR(50) UNIQUE,
    nombre                  VARCHAR(250) NOT NULL,
    descripcion_corta       VARCHAR(100),
    descripcion_larga       TEXT,
    id_marca                INT,
    id_fabricante           INT,
    id_segmento             INT,
    id_presentacion         INT,
    id_unidad_medida        INT NOT NULL,
    id_sub_unidad_medida    INT,
    piezas_por_unidad       DECIMAL(10,2) DEFAULT 1,
    factor_conversion_1     DECIMAL(10,4),
    factor_conversion_2     DECIMAL(10,4),
    factor_conversion_3     DECIMAL(10,4),
    iva                     DOUBLE DEFAULT 0,
    ieps                    DOUBLE DEFAULT 0,
    stock_minimo            DECIMAL(10,2) DEFAULT 0,
    stock_maximo            DECIMAL(10,2) DEFAULT 0,
    existencia_actual       DECIMAL(10,2) DEFAULT 0,
    activo                  TINYINT(1) DEFAULT 1 NOT NULL,
    created_at              DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at              DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    created_by              VARCHAR(50),
    updated_by              VARCHAR(50),
    FOREIGN KEY (id_marca)      REFERENCES xia_catalogs.marca(id),
    FOREIGN KEY (id_fabricante) REFERENCES xia_catalogs.fabricante(id),
    FOREIGN KEY (id_segmento)   REFERENCES xia_catalogs.segmento(id),
    FOREIGN KEY (id_presentacion) REFERENCES xia_catalogs.presentacion(id),
    FOREIGN KEY (id_unidad_medida) REFERENCES xia_catalogs.unidad_medida(id),
    FOREIGN KEY (id_sub_unidad_medida) REFERENCES xia_catalogs.sub_unidad_medida(id),
    INDEX idx_producto_activo_nombre (activo, nombre),
    INDEX idx_producto_marca (id_marca),
    INDEX idx_producto_fabricante (id_fabricante),
    INDEX idx_producto_segmento (id_segmento),
    INDEX idx_producto_presentacion (id_presentacion),
    INDEX idx_producto_busqueda (activo, id_marca, id_segmento),
    INDEX idx_producto_unidad (id_unidad_medida)
) ENGINE=InnoDB COMMENT='Producto principal. Precios en producto_precio. Imágenes en producto_imagen.';

CREATE TABLE producto_imagen (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    id_producto     INT NOT NULL,
    url             VARCHAR(500) NOT NULL,
    descripcion     VARCHAR(250),
    orden           INT DEFAULT 0,
    principal       TINYINT(1) DEFAULT 0,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (id_producto) REFERENCES producto(id) ON DELETE CASCADE,
    INDEX idx_imagen_producto_orden (id_producto, orden),
    INDEX idx_imagen_principal (id_producto, principal)
) ENGINE=InnoDB COMMENT='URLs de imágenes en S3/MinIO/CDN. NO BLOB en BD.';

CREATE TABLE producto_precio (
    id                      INT AUTO_INCREMENT PRIMARY KEY,
    id_producto             INT NOT NULL,
    precio_costo            DECIMAL(12,4) NOT NULL,
    precio_venta            DECIMAL(12,4) NOT NULL,
    porcentaje_descuento    DECIMAL(5,2) DEFAULT 0,
    importe_descuento       DECIMAL(12,4) DEFAULT 0,
    fecha_inicio            DATE NOT NULL,
    fecha_fin               DATE,
    activo                  TINYINT(1) DEFAULT 1 NOT NULL,
    created_at              DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_by              VARCHAR(50),
    FOREIGN KEY (id_producto) REFERENCES producto(id) ON DELETE CASCADE,
    INDEX idx_precio_producto_vigente (id_producto, activo, fecha_inicio),
    INDEX idx_precio_vigencia (fecha_inicio, fecha_fin),
    INDEX idx_precio_producto_fk (id_producto)
) ENGINE=InnoDB COMMENT='Histórico de precios. activo=1 y fecha_fin=NULL es el vigente.';

-- ======================================================================
-- 3. IMPUESTOS  (xia_taxes)
-- ======================================================================

USE xia_taxes;

CREATE TABLE impuesto (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    tipo            VARCHAR(20) NOT NULL,
    clave           VARCHAR(10) NOT NULL UNIQUE,
    descripcion     VARCHAR(200),
    porcentaje      DECIMAL(6,4) NOT NULL,
    aplicacion      VARCHAR(20),
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    INDEX idx_impuesto_activo_tipo (activo, tipo)
) ENGINE=InnoDB COMMENT='Impuestos individuales (IVA 16%, IEPS 8%)';

CREATE TABLE impuesto_grupo (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    nombre          VARCHAR(100) NOT NULL UNIQUE,
    descripcion     VARCHAR(250),
    activo          TINYINT(1) DEFAULT 1 NOT NULL
) ENGINE=InnoDB COMMENT='Grupos de impuestos (ej: IVA+IEPS)';

CREATE TABLE impuesto_grupo_detalle (
    id_impuesto_grupo   INT NOT NULL,
    id_impuesto         INT NOT NULL,
    orden               INT DEFAULT 1,
    PRIMARY KEY (id_impuesto_grupo, id_impuesto),
    FOREIGN KEY (id_impuesto_grupo) REFERENCES impuesto_grupo(id) ON DELETE CASCADE,
    FOREIGN KEY (id_impuesto) REFERENCES impuesto(id) ON DELETE CASCADE
) ENGINE=InnoDB COMMENT='Relación N:N Grupo↔Impuesto. PK compuesta evita duplicados.';

CREATE TABLE producto_impuesto (
    id_producto         INT NOT NULL,
    id_impuesto_grupo   INT NOT NULL,
    PRIMARY KEY (id_producto, id_impuesto_grupo),
    FOREIGN KEY (id_producto)       REFERENCES xia_products.producto(id) ON DELETE CASCADE,
    FOREIGN KEY (id_impuesto_grupo) REFERENCES impuesto_grupo(id) ON DELETE CASCADE,
    INDEX idx_prod_impuesto_producto (id_producto),
    INDEX idx_prod_impuesto_grupo (id_impuesto_grupo)
) ENGINE=InnoDB COMMENT='Asignación de grupo de impuestos a producto.';

-- ======================================================================
-- 4. ALMACENES E INVENTARIO  (xia_warehouse)
-- ======================================================================

USE xia_warehouse;

CREATE TABLE almacen (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(20) NOT NULL UNIQUE,
    nombre          VARCHAR(150) NOT NULL,
    direccion       VARCHAR(250),
    tipo            VARCHAR(30) DEFAULT 'GENERAL',
    es_default      TINYINT(1) DEFAULT 0,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    INDEX idx_almacen_activo (activo, nombre)
) ENGINE=InnoDB COMMENT='Almacenes físicos. tipo: GENERAL, CONSIGNACION, TRANSITO, VIRTUAL';

CREATE TABLE almacen_usuario (
    id_almacen  INT NOT NULL,
    id_usuario  INT NOT NULL,
    id_grupo    INT,
    PRIMARY KEY (id_almacen, id_usuario),
    FOREIGN KEY (id_almacen) REFERENCES almacen(id) ON DELETE CASCADE,
    INDEX idx_alm_usuario_usuario (id_usuario)
) ENGINE=InnoDB COMMENT='Asignación de usuarios a almacenes. id_usuario → FK externa (Auth).';

CREATE TABLE carga (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    codigo              VARCHAR(30) NOT NULL UNIQUE,
    id_almacen_origen   INT,
    id_almacen_destino  INT NOT NULL,
    tipo_carga          VARCHAR(20) NOT NULL,
    fecha_carga         DATE NOT NULL,
    estatus             VARCHAR(20) DEFAULT 'PENDIENTE' NOT NULL,
    notas               TEXT,
    created_by          VARCHAR(50),
    created_at          DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at          DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (id_almacen_origen)  REFERENCES almacen(id),
    FOREIGN KEY (id_almacen_destino) REFERENCES almacen(id),
    CONSTRAINT chk_carga_estatus CHECK (estatus IN ('PENDIENTE', 'EN_PROCESO', 'COMPLETADO', 'CANCELADO')),
    CONSTRAINT chk_carga_tipo CHECK (tipo_carga IN ('ENTRADA', 'SALIDA', 'TRANSFERENCIA', 'AJUSTE')),
    INDEX idx_carga_destino_estatus (id_almacen_destino, estatus),
    INDEX idx_carga_fecha (fecha_carga),
    INDEX idx_carga_tipo_estatus (tipo_carga, estatus)
) ENGINE=InnoDB COMMENT='Encabezado de movimiento de almacén';

CREATE TABLE carga_detalle (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    id_carga            INT NOT NULL,
    id_producto         INT NOT NULL,
    cantidad            DECIMAL(10,2) NOT NULL,
    precio_unitario     DECIMAL(12,4),
    stock_inicial       DECIMAL(10,2),
    stock_final         DECIMAL(10,2),
    UNIQUE KEY uq_carga_producto (id_carga, id_producto),
    FOREIGN KEY (id_carga)    REFERENCES carga(id) ON DELETE CASCADE,
    FOREIGN KEY (id_producto) REFERENCES xia_products.producto(id),
    INDEX idx_carga_detalle_producto (id_producto)
) ENGINE=InnoDB COMMENT='Líneas de movimiento de almacén. UNIQUE(id_carga, id_producto).';

CREATE TABLE carga_lote (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    id_carga_detalle    INT NOT NULL,
    lote                VARCHAR(50) NOT NULL,
    cantidad            DECIMAL(10,2) NOT NULL,
    fecha_caducidad     DATE,
    ubicacion           VARCHAR(50),
    UNIQUE KEY uq_carga_detalle_lote (id_carga_detalle, lote),
    FOREIGN KEY (id_carga_detalle) REFERENCES carga_detalle(id) ON DELETE CASCADE,
    INDEX idx_carga_lote_caducidad (fecha_caducidad),
    INDEX idx_carga_lote_lote (lote)
) ENGINE=InnoDB COMMENT='Lotes de una línea de carga. Hereda producto vía carga_detalle.';

CREATE TABLE inventario (
    id_producto         INT NOT NULL,
    id_almacen          INT NOT NULL,
    stock_actual        DECIMAL(10,2) DEFAULT 0,
    stock_comprometido  DECIMAL(10,2) DEFAULT 0,
    stock_disponible    DECIMAL(10,2) DEFAULT 0,
    updated_at          DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (id_producto, id_almacen),
    FOREIGN KEY (id_producto) REFERENCES xia_products.producto(id),
    FOREIGN KEY (id_almacen)  REFERENCES almacen(id),
    INDEX idx_inventario_almacen (id_almacen),
    INDEX idx_inventario_bajo_stock (stock_disponible)
) ENGINE=InnoDB COMMENT='Stock en tiempo real por producto/almacén';

CREATE TABLE inventario_lote (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    id_producto     INT NOT NULL,
    id_almacen      INT NOT NULL,
    lote            VARCHAR(50) NOT NULL,
    cantidad        DECIMAL(10,2) NOT NULL,
    fecha_caducidad DATE,
    ubicacion       VARCHAR(50),
    UNIQUE KEY uq_inventario_lote (id_producto, id_almacen, lote),
    FOREIGN KEY (id_producto) REFERENCES xia_products.producto(id),
    FOREIGN KEY (id_almacen)  REFERENCES almacen(id),
    INDEX idx_inv_lote_caducidad (fecha_caducidad),
    INDEX idx_inv_lote_producto (id_producto)
) ENGINE=InnoDB COMMENT='Trazabilidad completa de lotes por producto/almacén';

-- ======================================================================
-- 5. VENTAS  (xia_sales)
-- ======================================================================

USE xia_sales;

CREATE TABLE cliente (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    codigo          VARCHAR(30) UNIQUE,
    nombre          VARCHAR(250) NOT NULL,
    rfc             VARCHAR(13) UNIQUE,
    telefono        VARCHAR(20),
    email           VARCHAR(100),
    direccion       TEXT,
    activo          TINYINT(1) DEFAULT 1 NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    INDEX idx_cliente_activo_nombre (activo, nombre)
) ENGINE=InnoDB COMMENT='Clientes para ventas';

CREATE TABLE venta (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    folio           VARCHAR(30) NOT NULL UNIQUE,
    id_cliente      INT,
    id_almacen      INT NOT NULL,
    fecha           DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    subtotal        DECIMAL(12,4) NOT NULL,
    descuento       DECIMAL(12,4) DEFAULT 0,
    impuesto_total  DECIMAL(12,4) DEFAULT 0,
    total           DECIMAL(12,4) NOT NULL,
    estatus         VARCHAR(20) DEFAULT 'COMPLETADA' NOT NULL,
    created_by      VARCHAR(50),
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (id_cliente) REFERENCES cliente(id),
    FOREIGN KEY (id_almacen) REFERENCES xia_warehouse.almacen(id),
    CONSTRAINT chk_venta_estatus CHECK (estatus IN ('COMPLETADA', 'CANCELADA', 'DEVOLUCION')),
    INDEX idx_venta_fecha (fecha),
    INDEX idx_venta_cliente_fecha (id_cliente, fecha),
    INDEX idx_venta_almacen_fecha (id_almacen, fecha),
    INDEX idx_venta_estatus_fecha (estatus, fecha)
) ENGINE=InnoDB COMMENT='Encabezado de ventas. BIGINT para alto volumen. Particionar por año/mes.';

CREATE TABLE venta_detalle (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    id_venta            BIGINT NOT NULL,
    id_producto         INT NOT NULL,
    cantidad            DECIMAL(10,2) NOT NULL,
    precio_unitario     DECIMAL(12,4) NOT NULL,
    descuento           DECIMAL(12,4) DEFAULT 0,
    impuesto            DECIMAL(12,4) DEFAULT 0,
    subtotal            DECIMAL(12,4) NOT NULL,
    lote                VARCHAR(50),
    FOREIGN KEY (id_venta)    REFERENCES venta(id) ON DELETE CASCADE,
    FOREIGN KEY (id_producto) REFERENCES xia_products.producto(id),
    INDEX idx_venta_detalle_venta (id_venta),
    INDEX idx_venta_detalle_producto (id_producto),
    INDEX idx_venta_detalle_lote (id_producto, lote)
) ENGINE=InnoDB COMMENT='Líneas de venta con trazabilidad de lote.';

-- ======================================================================
-- 6. ESCALABILIDAD - Contadores
-- ======================================================================

USE xia_warehouse;

CREATE TABLE inventario_contador (
    id_almacen              INT PRIMARY KEY,
    total_productos         INT DEFAULT 0,
    total_piezas            DECIMAL(14,2) DEFAULT 0,
    productos_bajo_minimo   INT DEFAULT 0,
    valor_inventario        DECIMAL(16,2) DEFAULT 0,
    updated_at              DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (id_almacen) REFERENCES almacen(id)
) ENGINE=InnoDB COMMENT='Contadores de inventario precalculados';

USE xia_sales;

CREATE TABLE venta_contador_diario (
    fecha               DATE NOT NULL,
    id_almacen          INT NOT NULL,
    total_ventas        INT DEFAULT 0,
    total_importe       DECIMAL(16,2) DEFAULT 0,
    total_cancelaciones INT DEFAULT 0,
    PRIMARY KEY (fecha, id_almacen),
    FOREIGN KEY (id_almacen) REFERENCES xia_warehouse.almacen(id),
    INDEX idx_venta_contador_fecha (fecha)
) ENGINE=InnoDB COMMENT='Resumen diario de ventas por almacén';

-- ======================================================================
-- 7. ESCALABILIDAD - Archivo histórico
-- ======================================================================

USE xia_warehouse;

CREATE TABLE carga_archivo (
    id                  INT PRIMARY KEY,
    codigo              VARCHAR(30) NOT NULL,
    id_almacen_origen   INT,
    id_almacen_destino  INT NOT NULL,
    tipo_carga          VARCHAR(20) NOT NULL,
    fecha_carga         DATE NOT NULL,
    estatus             VARCHAR(20) NOT NULL,
    notas               TEXT,
    created_by          VARCHAR(50),
    created_at          DATETIME NOT NULL,
    INDEX idx_carga_archivo_fecha (fecha_carga)
) ENGINE=InnoDB COMMENT='Cargas históricas (>90 días)';

USE xia_sales;

CREATE TABLE venta_archivo (
    id              BIGINT PRIMARY KEY,
    folio           VARCHAR(30) NOT NULL,
    id_cliente      INT,
    id_almacen      INT NOT NULL,
    fecha           DATETIME NOT NULL,
    total           DECIMAL(12,4) NOT NULL,
    estatus         VARCHAR(20) NOT NULL,
    INDEX idx_venta_archivo_fecha (fecha)
) ENGINE=InnoDB COMMENT='Ventas históricas (>6 meses)';

-- ======================================================================
-- 8. AUDITORÍA Y EVENTOS
-- ======================================================================

USE xia_audit;

CREATE TABLE auditoria_cambio (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    tabla           VARCHAR(50) NOT NULL,
    id_registro     INT NOT NULL,
    operacion       VARCHAR(10) NOT NULL,
    campo           VARCHAR(50),
    valor_anterior  TEXT,
    valor_nuevo     TEXT,
    usuario         VARCHAR(50),
    ip              VARCHAR(45),
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    INDEX idx_audit_tabla_registro (tabla, id_registro),
    INDEX idx_audit_fecha (created_at),
    INDEX idx_audit_usuario (usuario, created_at)
) ENGINE=InnoDB COMMENT='Auditoría de cambios. Insertar con triggers en tablas críticas.';

CREATE TABLE outbox_evento (
    id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
    aggregate_type      VARCHAR(50) NOT NULL,
    aggregate_id        VARCHAR(50) NOT NULL,
    event_type          VARCHAR(50) NOT NULL,
    payload             JSON NOT NULL,
    created_at          DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    procesado           TINYINT(1) DEFAULT 0 NOT NULL,
    INDEX idx_outbox_pendientes (procesado, created_at),
    INDEX idx_outbox_aggregate (aggregate_type, aggregate_id)
) ENGINE=InnoDB COMMENT='Transactional Outbox. Garantiza entrega de eventos.';

-- ======================================================================
-- 9. CONFIGURACIÓN
-- ======================================================================

USE xia_catalogs;

CREATE TABLE configuracion (
    clave       VARCHAR(100) PRIMARY KEY,
    valor       TEXT NOT NULL,
    tipo        VARCHAR(20) DEFAULT 'STRING',
    descripcion VARCHAR(250),
    updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL
) ENGINE=InnoDB COMMENT='Parámetros del sistema';

-- Datos semilla de configuración
INSERT IGNORE INTO configuracion (clave, valor, tipo, descripcion) VALUES
('impuesto_default_iva', '16.0000', 'DECIMAL', 'IVA por defecto'),
('impuesto_default_ieps', '0.0000', 'DECIMAL', 'IEPS por defecto'),
('almacen_default_id', '1', 'INT', 'Almacén por defecto'),
('stock_minimo_default', '5', 'INT', 'Stock mínimo para alertas'),
('max_resultados_busqueda', '100', 'INT', 'Límite resultados API');

-- ======================================================================
-- 10. DATOS SEMILLA MÍNIMOS
-- ======================================================================

USE xia_catalogs;

INSERT IGNORE INTO unidad_medida (codigo, nombre, abreviatura) VALUES
('PZA', 'Pieza', 'pza'),
('KG',  'Kilogramo', 'kg'),
('LT',  'Litro', 'lt'),
('M',   'Metro', 'm'),
('CJA', 'Caja', 'cja');

USE xia_warehouse;

INSERT IGNORE INTO almacen (codigo, nombre, tipo, es_default) VALUES
('ALM01', 'Almacén Principal', 'GENERAL', 1);

USE xia_taxes;

INSERT IGNORE INTO impuesto (tipo, clave, descripcion, porcentaje, aplicacion) VALUES
('IVA', 'IVA16', 'IVA 16%', 16.0000, 'TASA'),
('IVA', 'IVA0',  'IVA 0%',  0.0000,  'TASA'),
('IEPS', 'IEPS8', 'IEPS 8%', 8.0000, 'TASA');

-- ======================================================================
-- 11. VISTA (reemplaza MATERIALIZED VIEW de PostgreSQL)
-- ======================================================================

USE xia_products;

-- En MySQL no hay MATERIALIZED VIEW nativa.
-- Se usa una tabla normal que se refresca con un PROCEDURE.
CREATE TABLE producto_catalogo_cache (
    id_producto         INT PRIMARY KEY,
    codigo              VARCHAR(30),
    codigo_barras       VARCHAR(50),
    nombre              VARCHAR(250),
    descripcion_corta   VARCHAR(100),
    marca_nombre        VARCHAR(150),
    fabricante_nombre   VARCHAR(150),
    segmento_nombre     VARCHAR(150),
    presentacion_nombre VARCHAR(150),
    unidad_abreviatura  VARCHAR(10),
    precio_venta        DECIMAL(12,4),
    iva                 DOUBLE,
    ieps                DOUBLE,
    stock_global        DECIMAL(10,2),
    imagen_principal    VARCHAR(500),
    activo              TINYINT(1),
    updated_at          DATETIME,
    INDEX idx_cache_activo_nombre (activo, nombre),
    INDEX idx_cache_barras (codigo_barras),
    INDEX idx_cache_busqueda (activo, segmento_nombre, marca_nombre)
) ENGINE=InnoDB COMMENT='Cache de catálogo de productos. Refrescar vía PROCEDURE.';

-- ======================================================================
-- 12. PROCEDIMIENTOS ALMACENADOS
-- ======================================================================

DELIMITER $$

-- Refrescar cache de productos
CREATE PROCEDURE sp_refrescar_producto_cache()
BEGIN
    TRUNCATE TABLE producto_catalogo_cache;
    
    INSERT INTO producto_catalogo_cache
    SELECT
        p.id,
        p.codigo,
        p.codigo_barras,
        p.nombre,
        p.descripcion_corta,
        m.nombre,
        f.nombre,
        s.nombre,
        pr.nombre,
        u.abreviatura,
        pp.precio_venta,
        p.iva,
        p.ieps,
        COALESCE(SUM(inv.stock_disponible), 0),
        pi_min.url,
        p.activo,
        p.updated_at
    FROM producto p
    LEFT JOIN xia_catalogs.marca m               ON p.id_marca = m.id
    LEFT JOIN xia_catalogs.fabricante f           ON p.id_fabricante = f.id
    LEFT JOIN xia_catalogs.segmento s             ON p.id_segmento = s.id
    LEFT JOIN xia_catalogs.presentacion pr        ON p.id_presentacion = pr.id
    LEFT JOIN xia_catalogs.unidad_medida u        ON p.id_unidad_medida = u.id
    LEFT JOIN producto_precio pp                  ON p.id = pp.id_producto 
        AND pp.activo = 1 AND pp.fecha_fin IS NULL
    LEFT JOIN producto_imagen pi_min              ON p.id = pi_min.id_producto 
        AND pi_min.principal = 1
    LEFT JOIN xia_warehouse.inventario inv        ON p.id = inv.id_producto
    GROUP BY p.id, m.nombre, f.nombre, s.nombre, pr.nombre, u.abreviatura, 
             pp.precio_venta, pi_min.url;
END$$

-- Archivar cargas completadas/canceladas > 90 días
CREATE PROCEDURE sp_archivar_cargas()
BEGIN
    INSERT INTO xia_warehouse.carga_archivo
    SELECT * FROM xia_warehouse.carga
    WHERE estatus IN ('COMPLETADO', 'CANCELADO')
      AND fecha_carga < DATE_SUB(CURDATE(), INTERVAL 90 DAY);
    
    DELETE FROM xia_warehouse.carga
    WHERE estatus IN ('COMPLETADO', 'CANCELADO')
      AND fecha_carga < DATE_SUB(CURDATE(), INTERVAL 90 DAY);
END$$

-- Archivar ventas > 6 meses
CREATE PROCEDURE sp_archivar_ventas()
BEGIN
    INSERT INTO xia_sales.venta_archivo
    SELECT * FROM xia_sales.venta
    WHERE fecha < DATE_SUB(NOW(), INTERVAL 6 MONTH);
    
    DELETE FROM xia_sales.venta
    WHERE fecha < DATE_SUB(NOW(), INTERVAL 6 MONTH);
END$$

DELIMITER ;

-- ======================================================================
-- FIN DEL SCRIPT
-- ======================================================================
