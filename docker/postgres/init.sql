-- Crea los esquemas que esperan el backend.
-- application.yml usa default_schema: xia_maestra_system,
-- pero las 18 entidades JPA tienen @Table(schema="system_xia_transactional"),
-- así que ahí es donde Hibernate va a buscar/crear las tablas.
-- Creamos ambos por seguridad.
CREATE SCHEMA IF NOT EXISTS xia_maestra_system;
CREATE SCHEMA IF NOT EXISTS system_xia_transactional;
GRANT ALL ON SCHEMA xia_maestra_system       TO postgres;
GRANT ALL ON SCHEMA system_xia_transactional TO postgres;
