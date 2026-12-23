/**
 * CATÁLOGO DE DEMOSTRACIÓN. Marcas, modelos, precios y fichas son ficticios.
 *
 * Campos:
 *  id, slug       únicos; el slug forma la URL /producto/<slug>
 *  category       id de src/data/categories.js
 *  price          número, en la moneda de src/config/store.js
 *  availability   'disponible' | 'pocas' | 'agotado'
 *  promo          'oferta' | 'nuevo' | 'destacado' | null
 *  featured       aparece en la portada
 *  images         rutas en /public o URLs completas (la primera es la principal)
 *  specs          pares { etiqueta: valor } para la ficha y el comparador
 */
const item = (id, slug, name, category, brand, model, price, availability, promo, featured, description, specs) => ({
  id, slug, name, category, brand, model, price, availability, promo, featured, description, specs,
  images: [1, 2, 3].map((n) => `/images/products/${slug}-${n}.svg`),
});

export const products = [
  item('p01', 'smart-tv-lumen-55-4k', 'Smart TV Lumen 55" 4K UHD', 'televisores', 'Lumen', 'LM-55U4', 489, 'disponible', 'oferta', true,
    'Televisor 4K de 55 pulgadas con sistema inteligente para series, deportes y videojuegos en la sala.',
    { Pantalla: '55 pulgadas', Resolución: '3840 × 2160', HDR: 'HDR10', Puertos: '3 HDMI, 2 USB', Conectividad: 'Wi-Fi y Bluetooth' }),
  item('p02', 'smart-tv-lumen-43-fhd', 'Smart TV Lumen 43" Full HD', 'televisores', 'Lumen', 'LM-43F2', 279, 'disponible', null, false,
    'Tamaño equilibrado para dormitorio o sala pequeña, con aplicaciones de streaming integradas.',
    { Pantalla: '43 pulgadas', Resolución: '1920 × 1080', HDR: 'No', Puertos: '2 HDMI, 1 USB', Conectividad: 'Wi-Fi' }),
  item('p03', 'split-brisa-12000-inverter', 'Aire acondicionado Split Brisa Inverter 12 000 BTU', 'aires-acondicionados', 'Brisa', 'BR-12INV', 429, 'disponible', 'destacado', true,
    'Split inverter para habitaciones medianas, con control remoto y modo nocturno.',
    { Capacidad: '12 000 BTU', Tecnología: 'Inverter', Voltaje: '220 V', Modos: 'Frío, ventilación, deshumidificación', 'Área orientativa': '15 a 22 m²' }),
  item('p04', 'split-brisa-18000', 'Aire acondicionado Split Brisa 18 000 BTU', 'aires-acondicionados', 'Brisa', 'BR-18STD', 565, 'pocas', null, false,
    'Mayor capacidad de enfriamiento para salas y locales pequeños.',
    { Capacidad: '18 000 BTU', Tecnología: 'Convencional', Voltaje: '220 V', Modos: 'Frío y ventilación', 'Área orientativa': '24 a 32 m²' }),
  item('p05', 'lavadora-nordika-automatica-9kg', 'Lavadora automática Nordika 9 kg', 'lavadoras', 'Nordika', 'NK-W900', 359, 'disponible', 'nuevo', true,
    'Carga superior con programas automáticos y tambor de acero inoxidable.',
    { Capacidad: '9 kg', Carga: 'Superior', Programas: '8', Tambor: 'Acero inoxidable', Voltaje: '110 V' }),
  item('p06', 'lavadora-nordika-semiautomatica-7kg', 'Lavadora semiautomática Nordika 7 kg', 'lavadoras', 'Nordika', 'NK-S700', 169, 'disponible', null, false,
    'Doble tina para lavar y centrifugar, sencilla y de bajo consumo de agua.',
    { Capacidad: '7 kg', Carga: 'Superior, doble tina', Programas: '2', Tambor: 'Plástico reforzado', Voltaje: '110 V' }),
  item('p07', 'colchon-nube-queen-ortopedico', 'Colchón Nube Ortopédico Queen', 'colchones', 'Nube', 'NB-ORTO-Q', 249, 'disponible', 'oferta', true,
    'Firmeza media-alta con capa acolchada y tejido transpirable.',
    { Medida: '152 × 203 cm', Firmeza: 'Media-alta', Altura: '25 cm', Núcleo: 'Resortes independientes' }),
  item('p08', 'colchon-nube-individual-espuma', 'Colchón Nube Individual de espuma', 'colchones', 'Nube', 'NB-ESP-I', 99, 'disponible', null, false,
    'Opción ligera para camas individuales, cuartos de invitados o literas.',
    { Medida: '99 × 190 cm', Firmeza: 'Media', Altura: '18 cm', Núcleo: 'Espuma de alta densidad' }),
  item('p09', 'cocina-casalta-4-hornillas', 'Cocina de gas Casalta 4 hornillas con horno', 'cocinas', 'Casalta', 'CS-G460', 319, 'disponible', null, true,
    'Cocina de pie con horno, tapa de cristal y parrillas resistentes.',
    { Hornillas: '4', Combustible: 'Gas licuado', Horno: 'Sí, 60 L', Encendido: 'Eléctrico' }),
  item('p10', 'fogon-voltra-induccion-2-zonas', 'Fogón de inducción Voltra 2 zonas', 'cocinas', 'Voltra', 'VT-IND2', 129, 'disponible', 'nuevo', false,
    'Superficie de cristal con control táctil, temporizador y bloqueo infantil.',
    { Hornillas: '2', Combustible: 'Eléctrico (inducción)', Potencia: '3500 W', Encendido: 'Táctil' }),
  item('p11', 'moto-voltra-urban-2000w', 'Moto eléctrica Voltra Urban 2000 W', 'motos-electricas', 'Voltra', 'VT-URB20', 1450, 'pocas', 'destacado', true,
    'Scooter urbano con batería de litio extraíble para los trayectos diarios.',
    { Motor: '2000 W', Batería: 'Litio 72 V 30 Ah', 'Autonomía estimada': 'Hasta 70 km', 'Velocidad máx.': '60 km/h', 'Tiempo de carga': '6 a 8 h' }),
  item('p12', 'moto-voltra-city-1200w', 'Moto eléctrica Voltra City 1200 W', 'motos-electricas', 'Voltra', 'VT-CTY12', 980, 'agotado', null, false,
    'Modelo compacto y ligero para recorridos cortos dentro de la ciudad.',
    { Motor: '1200 W', Batería: 'Grafeno 60 V 32 Ah', 'Autonomía estimada': 'Hasta 50 km', 'Velocidad máx.': '45 km/h', 'Tiempo de carga': '8 h' }),
  item('p13', 'refrigerador-nordika-12-pies', 'Refrigerador Nordika 12 pies No Frost', 'refrigeracion', 'Nordika', 'NK-R12NF', 629, 'disponible', null, true,
    'Dos puertas, sin escarcha y con cajón para vegetales.',
    { Capacidad: '12 pies³', Sistema: 'No Frost', Puertas: '2', Voltaje: '110 V' }),
  item('p14', 'congelador-nordika-horizontal-200l', 'Congelador horizontal Nordika 200 L', 'refrigeracion', 'Nordika', 'NK-C200', 339, 'disponible', null, false,
    'Congelador tipo arcón para el hogar o pequeños negocios.',
    { Capacidad: '200 L', Sistema: 'Estático', Puertas: '1 tapa superior', Voltaje: '110 V' }),
  item('p15', 'ventilador-brisa-pedestal-18', 'Ventilador de pedestal Brisa 18"', 'ventiladores', 'Brisa', 'BR-F18', 49, 'disponible', 'oferta', false,
    'Ventilador de altura regulable con tres velocidades y oscilación.',
    { Diámetro: '18 pulgadas', Velocidades: '3', Potencia: '60 W', Oscilación: 'Sí' }),
  item('p16', 'ventilador-brisa-recargable-16', 'Ventilador recargable Brisa 16"', 'ventiladores', 'Brisa', 'BR-R16', 79, 'pocas', 'nuevo', false,
    'Con batería interna para seguir funcionando durante cortes de electricidad.',
    { Diámetro: '16 pulgadas', Velocidades: '3', Batería: 'Recargable', Oscilación: 'Sí' }),
  item('p17', 'juego-ollas-casalta-7-piezas', 'Juego de ollas Casalta 7 piezas', 'ollas-utensilios', 'Casalta', 'CS-OL7', 74, 'disponible', null, false,
    'Ollas de acero inoxidable con tapas de cristal para el uso diario.',
    { Piezas: '7', Material: 'Acero inoxidable', 'Apto para inducción': 'Sí' }),
  item('p18', 'olla-presion-voltra-electrica-6l', 'Olla de presión eléctrica Voltra 6 L', 'ollas-utensilios', 'Voltra', 'VT-OP6', 69, 'disponible', 'destacado', false,
    'Cocina granos y carnes en menos tiempo, con programas preajustados.',
    { Capacidad: '6 L', Potencia: '1000 W', Programas: '10', 'Recipiente antiadherente': 'Sí' }),
  item('p19', 'microondas-lumen-20l', 'Horno microondas Lumen 20 L', 'otros', 'Lumen', 'LM-MW20', 95, 'disponible', null, false,
    'Compacto, con plato giratorio y función de descongelado.',
    { Capacidad: '20 L', Potencia: '700 W', Control: 'Manual' }),
  item('p20', 'licuadora-casalta-1-5l', 'Licuadora Casalta 1,5 L', 'otros', 'Casalta', 'CS-LQ15', 39, 'disponible', null, false,
    'Vaso de cristal y cuchillas de acero para batidos y salsas.',
    { Capacidad: '1,5 L', Potencia: '600 W', Velocidades: '2 + pulso' }),
];
