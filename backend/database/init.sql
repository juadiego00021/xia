-- XIA System - Database Initialization
-- Creates required schemas

CREATE SCHEMA IF NOT EXISTS xia_maestra_system;
CREATE SCHEMA IF NOT EXISTS system_xia_transactional;
CREATE SCHEMA IF NOT EXISTS config;

-- Grant permissions
GRANT ALL PRIVILEGES ON SCHEMA xia_maestra_system TO xia_user;
GRANT ALL PRIVILEGES ON SCHEMA system_xia_transactional TO xia_user;
GRANT ALL PRIVILEGES ON SCHEMA config TO xia_user;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA xia_maestra_system TO xia_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA system_xia_transactional TO xia_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA config TO xia_user;
