# XIA - Sistema POS (Punto de Venta)

Sistema de punto de venta e inventario para retail, construido con **Laravel** (backend API) y **Next.js + React** (frontend unificado Admin + POS).

## Arquitectura Cliente-Servidor

```
┌─────────────────────────────────────────────────┐
│                  FRONTEND                        │
│          Next.js 14 + React 18                   │
│         ┌───────────┬──────────┐                │
│         │   Admin    │   POS    │                │
│         │  :3000     │  :3000   │                │
│         └─────┬─────┴────┬─────┘                │
│               │   Axios  │                       │
└───────────────┼──────────┼───────────────────────┘
                │   /api/*  │
┌───────────────┼──────────┼───────────────────────┐
│               ▼          ▼                        │
│           BACKEND Laravel 11 :8000                │
│    ┌──────────────────────────────────────┐      │
│    │  Controllers  →  Services  →  Models  │      │
│    └──────────────────────────────────────┘      │
│               │          │                        │
│         ┌─────▼──┐  ┌───▼────┐                   │
│         │PostgreSQL│ │ Redis  │                   │
│         │  :5432   │  │ :6379  │                   │
│         └──────────┘  └────────┘                   │
└───────────────────────────────────────────────────┘
```

## Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| **Backend API** | Laravel 11, PHP 8.3, PHP-FPM |
| **Frontend** | Next.js 14, React 18, TypeScript, Tailwind CSS |
| **Base de Datos** | PostgreSQL 16 (3 schemas) |
| **Cache** | Redis 7 |
| **Autenticación** | Laravel Sanctum (tokens API) |
| **UI Components** | Tailwind + Lucide Icons + Recharts |
| **State Management** | React Context + TanStack Query (server state) |
| **Forms** | React Hook Form + Zod validation |
| **DevOps** | Docker + Docker Compose |

## Estructura del Proyecto

```
.
├── backend/                   # Laravel API (PHP)
│   ├── app/
│   │   ├── Enums/             # Enums (TipoAlmacen, EstatusCarga)
│   │   ├── Http/
│   │   │   ├── Controllers/Api/  # 20 controladores REST
│   │   │   ├── Middleware/
│   │   │   ├── Requests/      # FormRequest validators
│   │   │   └── Resources/     # API Resource transformers
│   │   ├── Models/            # 21 modelos Eloquent
│   │   └── Services/          # 19 servicios de negocio
│   ├── database/
│   │   ├── migrations/        # 23 migraciones
│   │   ├── seeders/
│   │   └── init.sql           # Schemas PostgreSQL
│   ├── routes/
│   │   └── api.php            # Rutas RESTful protegidas
│   └── Dockerfile
│
├── frontend/                  # Next.js App (TypeScript)
│   ├── app/
│   │   ├── (admin)/           # Dashboard, Productos, Almacenes, Reportes
│   │   ├── (pos)/             # Punto de Venta, Checkout, Clientes
│   │   └── login/             # Autenticacion
│   ├── components/
│   │   ├── ui/                # Button, Input, Modal, Table, Badge, Select
│   │   ├── admin/             # Componentes especificos Admin
│   │   ├── pos/               # Componentes especificos POS
│   │   └── shared/            # Sidebar, Header, Layout
│   ├── hooks/                 # useAuth, useCart
│   ├── lib/
│   │   ├── api/               # Axios client + API services
│   │   └── utils/             # cn(), formatCurrency()
│   └── types/                 # TypeScript interfaces
│
├── docker-compose.yml         # Orquestacion local (postgres, redis, backend, frontend)
└── docs/                      # Documentacion y diagramas
    ├── diagrama_dbml.txt      # Esquema BD actual
    ├── diagramas.puml         # UML: despliegue, secuencias, API
    ├── rediseno_dbml.txt      # Rediseno de BD (26+ tablas)
    ├── escalabilidad_dbml.txt # Capa de escalabilidad
    ├── guia_migracion.md      # Guia de migracion de esquemas
    └── estrategia_escalabilidad.md
```

## Modelo MVC (Laravel)

El backend sigue estrictamente el patron **MVC**:

### Model (Eloquent)
- Cada tabla de BD tiene su clase Model en `app/Models/`
- Relaciones definidas con `belongsTo`, `hasMany`, etc.
- SoftDeletes en entidades relevantes
- Casts de atributos tipados (boolean, decimal, enum)

### View (Next.js Frontend)
- Componentes React renderizados en servidor (SSR) y cliente (CSR)
- App Router con Server/Client Components
- Tailwind CSS para estilos consistentes

### Controller (REST API)
- 20 controladores en `app/Http/Controllers/Api/`
- Cada uno inyecta un Service para logica de negocio
- Validacion via FormRequests dedicados
- Respuesta JSON estandar: `{ success, data, message }`

```
Request → FormRequest (validation)
        → Controller (orchestration)
        → Service (business logic)
        → Model (data access)
        → Resource (JSON transformation)
        → Response
```

## API Endpoints (RESTful)

### Autenticacion
| Method | Endpoint | Descripcion |
|--------|----------|-------------|
| POST | `/api/login` | Login (publico) |
| POST | `/api/logout` | Logout |
| GET | `/api/me` | Usuario actual |

### Catalogos (CRUD)
| Method | Endpoint | Descripcion |
|--------|----------|-------------|
| GET/POST | `/api/marcas` | Listar/Crear marcas |
| GET/PUT/DELETE | `/api/marcas/{id}` | Ver/Editar/Eliminar |
| ... | `/api/fabricantes`, `segmentos`, `presentaciones`, `unidades`, `sub-unidades` | Analogos |

### Productos
| Method | Endpoint | Descripcion |
|--------|----------|-------------|
| GET/POST | `/api/productos` | Listar/Crear |
| GET/PUT/DELETE | `/api/productos/{id}` | Ver/Editar/Eliminar |
| GET | `/api/productos/buscar/sku/{sku}` | Buscar por SKU |
| GET | `/api/productos/buscar/codigo/{codigo}` | Buscar por codigo de barras |
| POST | `/api/productos/{id}/imagenes` | Subir imagenes |
| GET/POST | `/api/productos/{id}/precios` | Historial de precios |

### Inventario y Cargas
| Method | Endpoint | Descripcion |
|--------|----------|-------------|
| GET/POST | `/api/cargas` | Listar/Crear carga |
| PATCH | `/api/cargas/{id}/estatus` | Cambiar estatus |
| GET | `/api/inventario/almacen/{id}` | Stock por almacen |
| POST | `/api/inventario/ajustar` | Ajustar stock |

### Ventas (POS)
| Method | Endpoint | Descripcion |
|--------|----------|-------------|
| POST | `/api/ventas` | Registrar venta (transaccional) |
| GET | `/api/ventas` | Listar ventas (filtros fecha/almacen) |
| GET | `/api/ventas/{id}/ticket` | Generar ticket |

### Reportes
| Method | Endpoint | Descripcion |
|--------|----------|-------------|
| GET | `/api/dashboard/resumen` | Resumen KPIs |
| GET | `/api/reportes/ventas-diarias` | Ventas por dia |
| GET | `/api/reportes/inventario-bajo` | Productos stock bajo |
| GET | `/api/reportes/cortes-z` | Cortes Z del dia |

## Metodologia Scrum

El desarrollo sigue **Scrum** con los siguientes roles y ceremonias:

### Roles
- **Product Owner**: Define prioridades del backlog (features del POS)
- **Scrum Master**: Facilita ceremonias, remueve bloqueos
- **Development Team**: Desarrolladores fullstack (Laravel + Next.js)

### Ceremonias
| Ceremonia | Frecuencia | Duracion | Proposito |
|-----------|-----------|----------|-----------|
| Sprint Planning | Inicio de sprint | 2h | Seleccionar PBIs del backlog |
| Daily Scrum | Diario | 15min | Sincronizacion del equipo |
| Sprint Review | Fin de sprint | 1h | Demo de incremento |
| Sprint Retro | Fin de sprint | 1h | Mejora continua |

### Artefactos
- **Product Backlog**: User stories priorizadas en `docs/backlog.md`
- **Sprint Backlog**: PBI seleccionados para el sprint actual
- **Increment**: Funcionalidad "Done" al final del sprint

### Definition of Done (DoD)
- [x] Codigo implementado
- [x] Pruebas unitarias pasando
- [x] Code review completado
- [x] Integrado en branch `develop`
- [x] Documentacion de API actualizada (si aplica)

## Comandos Rapidos

```bash
# Levantar todo el entorno
docker compose up -d --build

# Solo backend
docker compose up -d postgres redis backend

# Solo frontend
docker compose up -d frontend

# Ejecutar migraciones
docker compose exec backend php artisan migrate

# Ejecutar seeders
docker compose exec backend php artisan db:seed

# Acceder a Tinker (Laravel REPL)
docker compose exec backend php artisan tinker

# Limpiar cache
docker compose exec backend php artisan optimize:clear

# Ver logs
docker compose logs -f backend
docker compose logs -f frontend

# Detener todo
docker compose down
```

## URLs de Desarrollo

| Servicio | URL |
|----------|-----|
| Frontend (Admin) | http://localhost:3000/admin/dashboard |
| Frontend (POS) | http://localhost:3000/pos/pv |
| Backend API | http://localhost:8000/api |
| PostgreSQL | localhost:5432 |
| Redis | localhost:6379 |

## Base de Datos - Esquemas

| Schema | Tablas |
|--------|--------|
| `xia_maestra_system` | marcas, fabricantes, segmentos, presentaciones, unidades, sub_unidades, productos, producto_imagenes, producto_precios, impuestos, impuesto_grupos, impuesto_grupo_detalles, producto_impuestos |
| `system_xia_transactional` | almacenes, cargas, carga_detalles, inventarios, clientes, ventas, venta_detalles |
| `config` | configuraciones |
| public | users, user_almacen, personal_access_tokens |

## Next.js - App Router

Las rutas del frontend usan el App Router de Next.js 14:

```
/app
├── layout.tsx              # Root layout (providers, fuentes)
├── page.tsx                # Home (redirect segun auth)
├── login/page.tsx          # Login
├── admin/
│   ├── layout.tsx          # Admin shell (sidebar + header)
│   ├── dashboard/page.tsx  # Dashboard KPIs
│   ├── productos/page.tsx  # CRUD Productos
│   ├── almacenes/
│   │   ├── cargas/page.tsx # Control de Cargas
│   │   └── stock/page.tsx  # Inventario
│   └── reportes/page.tsx   # Reportes
└── pos/
    ├── layout.tsx          # POS shell (full-width)
    ├── pv/page.tsx         # Caja registradora
    ├── pv/checkout/page.tsx # Checkout
    └── clientes/page.tsx   # Gestion clientes
```

## Configuracion Inicial

1. Clonar repositorio
2. Copiar `.env.example` a `.env` en `backend/`
3. Ejecutar `docker compose up -d --build`
4. Ejecutar migraciones: `docker compose exec backend php artisan migrate`
5. Seedear datos: `docker compose exec backend php artisan db:seed`
6. Acceder a http://localhost:3000

### Credenciales por defecto (seeder)
- **Admin**: admin@xia.com / password
- **Usuario POS**: cajero@xia.com / password

## Convenciones de Codigo

### PHP (Laravel)
- PSR-12 estandar
- Tipos estrictos: `declare(strict_types=1)`
- Return type declarations en todos los metodos
- Nombres en espanol para el dominio del negocio
- Servicios para logica de negocio (NO en controladores)

### TypeScript (Next.js)
- Interfaces en `types/index.ts`
- Server Components por defecto, `"use client"` solo cuando necesario
- Custom hooks para logica reutilizable (`useAuth`, `useCart`)
- TanStack Query para fetch/ cache de datos del servidor
- Zod para validacion de formularios

### GIT
- `main`: produccion
- `develop`: integracion
- `feature/*`: nuevas funcionalidades
- `hotfix/*`: correcciones urgentes

## Licencia

Proyecto privado - XIA POS System
