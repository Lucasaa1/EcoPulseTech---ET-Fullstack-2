INSERT INTO productos (id, nombre, precio, imagen, descripcion) VALUES
    (1, 'Funda Smartphone Compostable', 19990, '/images/funda.jpg', 'Funda para smartphone compostable y biodegradable'),
    (2, 'Cargador Solar Portátil', 39990, '/images/powerbank_solar.png', 'Cargador portátil solar 22.5W'),
    (3, 'Audífonos Ecologicos', 59990, '/images/audifonos.jpg', 'Audífonos cómodos fabricados con plástico rescatado del océano.'),
    (4, 'Mouse hecho a base de bambú', 39990, '/images/mouse.jpg', 'Mouse ecologico hecho de bambú.'),
    (5, 'Teclado hecho a base de bambú', 49990, '/images/teclado.jpg', 'Teclado ecológico fabricado con bambú.'),
    (6, 'Taza térmica', 11990, '/images/Taza.png', 'Taza con tapa electronica para conservar la temperatura.')
ON CONFLICT(id) DO NOTHING;
