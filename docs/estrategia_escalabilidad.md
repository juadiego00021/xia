# ESTRATEGIA DE ESCALABILIDAD - Sistema XIA

## 🔥 DIAGNÓSTICO RÁPIDO

| Capa | Riesgo actual | Cuello de botella |
|------|:---:|---|
| Catálogos | 🟢 Bajo | Tablas pequeñas, alta lectura |
| Productos | 🟡 Medio | JOINs de 7+ tablas en búsquedas |
| Inventario | 🔴 Alto | JOINs pesados para calcular stock actual |
| Cargas | 🟡 Medio | Sin archivo histórico, tabla crece indefinidamente |
| Ventas (:9082) | 🔴 Alto | Millones de registros/año, sin partición |
| Imágenes | 🔴 Alto | `byte[]` en BD colapsa backups y ancho de banda |

---

## 🏗️ ARQUITECTURA DE ESCALABILIDAD

```
                        ┌─────────────┐
                        │   CDN       │  Imágenes de productos
                        │ (S3/MinIO)  │
                        └──────┬──────┘
                               │
  ┌────────┐  ┌────────┐  ┌───┴────┐  ┌──────────┐
  │ Admin  │  │  PV    │  │ Redis  │  │ RabbitMQ │
  │ :3001  │  │ :3002  │  │ Cache  │  │ / Kafka  │
  └───┬────┘  └───┬────┘  └───┬────┘  └────┬─────┘
      │           │           │             │
      └───────────┴───────────┴─────────────┘
                      │
              ┌───────┴────────┐
              │   API Gateway  │  Rate limiting, auth
              └───────┬────────┘
                      │
        ┌─────────────┼─────────────┐
        │             │             │
   ┌────┴────┐  ┌─────┴──────┐  ┌──┴───────────┐
   │ Backend │  │Transaccional│  │ Report Service│
   │ :9080   │  │   :9082     │  │  (Read-only)  │
   │ WRITE   │  │   WRITE     │  │  READ          │
   └────┬────┘  └─────┬──────┘  └──┬───────────┘
        │             │             │
   ┌────┴────┐  ┌─────┴──────┐  ┌──┴───────────┐
   │PostgreSQL│  │ PostgreSQL │  │  Réplica      │
   │PRIMARY   │  │ PRIMARY    │  │  Read-Only    │
   │(Write)   │  │ (Write)    │  │  (Read)       │
   └──────────┘  └────────────┘  └──────────────┘
```

### Componentes nuevos

| Componente | Rol | Cuándo se necesita |
|------------|-----|-------------------|
| **Redis** | Caché de catálogos, precios, sesiones | +50 usuarios concurrentes |
| **RabbitMQ/Kafka** | Procesamiento asíncrono, eventos | Cuando las escrituras demoran > 200ms |
| **API Gateway** | Rate limiting, autenticación centralizada | +3 microservicios o exposición a internet |
| **Read Replica** | Separar lecturas de escrituras | +100 consultas/segundo al catálogo |
| **CDN (S3/MinIO)** | Servir imágenes de producto | Desde día 1 (no guardar bytes en BD) |
| **Report Service** | Consultas pesadas sin afectar operación | Reportes de ventas, inventario, contabilidad |

---

## 📊 ESTRATEGIAS POR CAPA

### 1. CATÁLOGOS → Caché agresiva

```
[Admin] → [Redis] → (si no está) → [Read Replica PostgreSQL]
              ↑                         ↓
              └─────── TTL: 5 min ──────┘
```

**Implementación JPA:**
```java
@Entity
@Cacheable                    // Hibernate 2nd level cache
@Cache(usage = CacheConcurrencyStrategy.READ_ONLY)
@Table(name = "marca", schema = "schema_xia_catalogs")
public class Marca { ... }
```

**Redis como caché externo (Spring Cache):**
```java
@Cacheable(value = "marcas", key = "#id")
public Marca findById(Integer id) { ... }

@Cacheable(value = "marcas_activas")
public List<Marca> findActivas() { ... }

@CacheEvict(value = "marcas", allEntries = true)
public Marca save(Marca marca) { ... }
```

### 2. PRODUCTOS → Vista materializada + caché

El problema: cada búsqueda hace JOIN con 6 catálogos + precios + imágenes.

**Solución: `producto_catalogo_mview`**
- Se refresca cada 60s o con triggers
- 1 SELECT sin JOINs → respuesta < 10ms
- Hibernate: mapear a `@Entity` con `@Immutable`

```java
@Entity
@Immutable
@Table(name = "producto_catalogo_mview")
public class ProductoCatalogoView {
    @Id private Integer idProducto;
    private String codigo;
    private String nombre;
    private String marcaNombre;
    private String segmentoNombre;
    private BigDecimal precioVenta;
    private BigDecimal stockGlobal;
    private String imagenPrincipal;
    // ...
}
```

### 3. INVENTARIO → Contadores precalculados

El problema: `SUM(stock) GROUP BY id_producto, id_almacen` en cada consulta.

**Solución: tabla `inventario` (ya en el diseño) + `inventario_contador`**

```sql
-- Trigger que actualiza el contador al modificar inventario
CREATE OR REPLACE FUNCTION actualizar_contador_inventario()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE inventario_contador SET
        total_productos = (SELECT COUNT(*) FROM inventario WHERE id_almacen = NEW.id_almacen AND stock_disponible > 0),
        total_piezas = (SELECT COALESCE(SUM(stock_disponible), 0) FROM inventario WHERE id_almacen = NEW.id_almacen),
        productos_bajo_minimo = (SELECT COUNT(*) FROM inventario i JOIN producto p ON i.id_producto = p.id WHERE i.id_almacen = NEW.id_almacen AND i.stock_disponible <= p.stock_minimo),
        valor_inventario = (SELECT COALESCE(SUM(i.stock_disponible * pp.precio_costo), 0) FROM inventario i JOIN producto_precio pp ON i.id_producto = pp.id_producto WHERE i.id_almacen = NEW.id_almacen AND pp.activo = true AND pp.fecha_fin IS NULL),
        updated_at = NOW()
    WHERE id_almacen = NEW.id_almacen;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

### 4. VENTAS → Particionamiento + Archivo

```
Partition: venta_2026_05, venta_2026_06, ...
Archivo:   venta_archivo (datos > 6 meses)
```

```sql
-- Partición mensual automática
CREATE TABLE venta_2026_05 PARTITION OF venta
FOR VALUES FROM ('2026-05-01') TO ('2026-06-01');

-- Job nocturno: mueve ventas > 6 meses al archivo
INSERT INTO venta_archivo 
SELECT * FROM venta WHERE fecha < NOW() - INTERVAL '6 months';
DELETE FROM venta WHERE fecha < NOW() - INTERVAL '6 months';
```

### 5. PROCESAMIENTO ASÍNCRONO → Outbox Pattern

**Problema:** Al crear una carga de inventario, se necesitan 5 operaciones:
1. Insertar carga
2. Insertar carga_detalle (varios productos)
3. Insertar carga_lote (varios lotes)
4. Actualizar inventario
5. Actualizar inventario_lote
6. Actualizar inventario_contador
7. Notificar a admin

Las operaciones 4-7 **no deberían bloquear** la respuesta HTTP.

**Solución: Transactional Outbox**
```java
@Transactional
public Carga crearCarga(CargaDTO dto) {
    // 1-3. Dentro de la transacción
    Carga carga = cargaRepository.save(entity);
    cargaDetalleRepository.saveAll(detalles);
    cargaLoteRepository.saveAll(lotes);
    
    // 4. Insertar evento (misma transacción, garantía atómica)
    outboxRepository.save(new OutboxEvento(
        "Carga", carga.getId().toString(), "CargaCreada", payloadJson
    ));
    
    return carga; // Respuesta rápida al frontend
}

// Worker asíncrono (lee outbox → publica a RabbitMQ → consumidor actualiza inventario)
@Scheduled(fixedDelay = 1000)
public void procesarOutbox() {
    List<OutboxEvento> pendientes = outboxRepository.findByProcesadoFalse();
    // Publicar a RabbitMQ
    // Marcar como procesado
}
```

### 6. IMÁGENES → CDN desde día 1

```
NO:  SELECT imagen FROM producto_imagen WHERE id_producto = 123  (lento, backup enorme)
SÍ:  SELECT url FROM producto_imagen WHERE id_producto = 123       → https://cdn.xia.com/productos/123/foto1.webp
```

**Implementación:**
- Al subir imagen → Backend la manda a S3/MinIO, guarda la URL generada
- Frontend usa `<img src={url}>` directamente (el CDN sirve el archivo, no el backend)
- MinIO (self-hosted, compatible con S3) para desarrollo local

---

## 📈 MÉTRICAS DE REFERENCIA

| Escenario | Sin optimizar | Con optimizaciones |
|-----------|:---:|:---:|
| Búsqueda de productos (admin) | 200-500ms (7 JOINs) | < 10ms (vista materializada + caché) |
| Consulta stock por almacén | 300-800ms (JOIN anidado) | < 5ms (tabla inventario directa) |
| Reporte ventas del mes (10K registros) | 2-5s | < 100ms (partición mensual) |
| Carga de 100 productos | 3-5s (síncrono) | < 500ms (respuesta) + 2-3s (actualización asíncrona en background) |
| Imágenes de producto | 500ms-2s (byte[] desde BD) | < 50ms (CDN cacheada) |
| Dashboard de inventario (resumen) | 2-4s (COUNT masivo) | < 10ms (contadores precalculados) |

---

## 🧩 TECNOLOGÍAS RECOMENDADAS

| Tecnología | Uso | Alternativa |
|------------|-----|-------------|
| PostgreSQL 16 | BD primaria | Citus (distribuido) |
| pg_partman | Particionamiento automático | Native PG 12+ partitioning |
| Redis | Caché | Hazelcast (embebido en JVM) |
| MinIO | Almacenamiento de imágenes | AWS S3 |
| RabbitMQ | Mensajería (outbox → workers) | Kafka (si necesitas replay de eventos) |
| Debezium | CDC para auditoría (opcional) | Triggers PostgreSQL |
| Flyway | Migraciones de BD versionadas | Liquibase |

---

## ⏱️ ROADMAP DE ESCALABILIDAD

| Fase | Cuándo | Qué implementar |
|------|--------|----------------|
| **0. Ahora** | Ya | Rediseño de tablas con FK, índices, PK compuestas, timestamps |
| **1. Semana 1** | Junto con rediseño | Tabla `inventario` + `inventario_contador`, `producto_catalogo_mview` |
| **2. Semana 2** | Post-migración | CDN para imágenes (MinIO), eliminar `byte[]` de BD |
| **3. Mes 1** | +50 usuarios | Redis para caché de catálogos y precios |
| **4. Mes 3** | +100 usuarios | Outbox pattern + RabbitMQ para cargas y ventas asíncronas |
| **5. Mes 6** | +10K ventas/día | Particionamiento de ventas, archivo histórico, read replica |
| **6. Mes 12** | Múltiples clientes | Multi-tenancy con schemas separados, sharding por tenant |

---

## ⚡ RECOMENDACIONES JPA/HIBERNATE PARA ESCALABILIDAD

```java
// 1. SIEMPRE LAZY para colecciones
@OneToMany(fetch = FetchType.LAZY)
private List<ProductoImagen> imagenes;

// 2. Batch fetching para colecciones
@Entity
@BatchSize(size = 50)  // Carga 50 productos en un solo SELECT IN
public class Producto { ... }

// 3. EntityGraph para consultas específicas (evita N+1 y carga solo lo necesario)
@EntityGraph(attributePaths = {"marca", "precios"})
Optional<Producto> findById(Integer id);

// 4. Read-only para vistas materializadas
@Entity
@Immutable
@Table(name = "producto_catalogo_mview")
public class ProductoCatalogoView { ... }

// 5. Soft delete automático
@SQLDelete(sql = "UPDATE producto SET activo = false WHERE id = ?")
@Where(clause = "activo = true")
public class Producto { ... }

// 6. Dynamic update (solo columnas modificadas)
@DynamicUpdate
public class Producto { ... }

// 7. StatelessSession para operaciones batch masivas
StatelessSession session = sessionFactory.openStatelessSession();
session.beginTransaction();
for (Producto p : productos) {
    session.insert(p);  // No guarda en caché de sesión
}
session.getTransaction().commit();

// 8. Pool de conexiones HikariCP optimizado
// application.yml
spring.datasource.hikari:
  maximum-pool-size: 20      # Núcleos de CPU * 2 + número de discos
  minimum-idle: 5
  idle-timeout: 300000       # 5 minutos
  connection-timeout: 30000  # 30 segundos max espera
  leak-detection-threshold: 60000  # Alerta si una conexión se mantiene > 60s

// 9. Separar pool de lectura y escritura si hay réplica
spring.datasource.read:
  hikari.maximum-pool-size: 10
spring.datasource.write:
  hikari.maximum-pool-size: 5
```
