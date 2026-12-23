/** El campo id forma la URL: /categoria/<id> */
export const categories = [
  { id: 'televisores', name: 'Televisores y Smart TV', short: 'Televisores', popular: true },
  { id: 'aires-acondicionados', name: 'Aires acondicionados', short: 'Aires acondicionados', popular: true },
  { id: 'lavadoras', name: 'Lavadoras', short: 'Lavadoras', popular: true },
  { id: 'colchones', name: 'Colchones', short: 'Colchones', popular: true },
  { id: 'cocinas', name: 'Fogones y cocinas', short: 'Cocinas', popular: true },
  { id: 'motos-electricas', name: 'Motos eléctricas', short: 'Motos eléctricas', popular: true },
  { id: 'refrigeracion', name: 'Refrigeradores y congeladores', short: 'Refrigeración' },
  { id: 'ventiladores', name: 'Ventiladores', short: 'Ventiladores' },
  { id: 'ollas-utensilios', name: 'Ollas y utensilios de cocina', short: 'Ollas y utensilios' },
  { id: 'otros', name: 'Otros equipos y hogar', short: 'Otros equipos' },
].map((c) => ({ ...c, image: `/images/categories/${c.id}.svg` }));

export const getCategory = (id) => categories.find((c) => c.id === id);
