# Despliegue local del stack XIA

Levanta los 4 componentes (Postgres, backend Spring Boot, admin React, PV React) con un solo `docker compose up`.

## Requisitos
- Docker y Docker Compose v2 instalados.

Si aún no los tienes, en Ubuntu 24.04:
```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 docker-buildx
sudo usermod -aG docker $USER
# cierra sesión y vuelve a entrar, o ejecuta: newgrp docker
```

## Arrancar
Desde el directorio raíz del proyecto (`/home/user/Documentos/descomprimir`):
```bash
docker compose -f deploy/docker-compose.yml up --build
```

La primera vez tarda varios minutos (compila el backend con Maven y construye los frontends con npm).

## Servicios y puertos
| Servicio | URL                       |
|----------|---------------------------|
| Admin    | http://localhost:3001     |
| PV       | http://localhost:3002     |
| Backend  | http://localhost:9080/xia |
| Postgres | localhost:5432            |

Credenciales Postgres: `postgres` / `postgres`. Base: `xiaproduction`. Esquema: `xia_maestra_system`.

## Limitaciones conocidas
1. **Login no funciona**: el microservicio de auth (`:9081`) no está en los repos.
2. **Endpoints de datos fallan**: la DB tiene el esquema vacío (no hay scripts de tablas en el repo). Para que sirvan datos, hay que cargar un dump:
   ```bash
   docker exec -i xia-postgres psql -U postgres xiaproduction < /ruta/a/tu/dump.sql
   ```
   O cambiar `SPRING_JPA_HIBERNATE_DDL_AUTO=update` en `docker-compose.yml` para que Hibernate cree tablas a partir de las entidades JPA (no recomendado salvo para pruebas — no genera datos seed).
3. **Imágenes de productos**: el original las sirve desde S3, aquí no hay reemplazo.

## Comandos útiles
- Ver logs: `docker compose -f deploy/docker-compose.yml logs -f`
- Parar todo: `docker compose -f deploy/docker-compose.yml down`
- Borrar volumen (resetea Postgres): `docker compose -f deploy/docker-compose.yml down -v`
- Reconstruir solo el backend: `docker compose -f deploy/docker-compose.yml up --build backend`
