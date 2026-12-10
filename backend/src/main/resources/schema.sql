CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(120) NOT NULL,
    precio INTEGER NOT NULL CHECK (precio > 0),
    imagen VARCHAR(500) NOT NULL,
    descripcion VARCHAR(1000) NOT NULL
);

CREATE TABLE IF NOT EXISTS inicializaciones (
    clave TEXT NOT NULL PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username VARCHAR(64) NOT NULL UNIQUE,
    password_hash VARCHAR(60) NOT NULL,
    rol VARCHAR(16) NOT NULL CHECK (rol IN ('ADMIN', 'CLIENTE'))
);

CREATE TABLE IF NOT EXISTS mensajes_contacto (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    motivo VARCHAR(16) NOT NULL CHECK (motivo IN ('consulta', 'producto', 'pedido')),
    mensaje VARCHAR(500) NOT NULL
);
