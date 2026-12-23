/**
 * DATOS DEL NEGOCIO — este es el archivo que debe editar el administrador.
 * Un campo vacío ('') se muestra como "Por configurar" y no genera enlaces falsos.
 */
export const store = {
  name: 'ElectroCD',
  slogan: 'Tecnología y confort para tu hogar',

  /** true: muestra el aviso de que productos y precios son de ejemplo. */
  demoMode: true,

  /** Código ISO de la moneda (USD, EUR, CUP, DOP, COP, MXN...) y formato regional. */
  currency: 'USD , EUR , CUP',
  locale: 'es-US',

  contact: {
    whatsapp: '56739610', // Solo dígitos con prefijo de país, sin "+". Ej.: 5351234567
    phone: '56739610',
    email: 'ao171646@gmail.com',
    address: '',
    hours: '',
    facebook: 'https://www.facebook.com/share/14yYBRCVwW8/?mibextid=wwXlfr', // URL completa: https://facebook.com/tu-pagina
    instagram: 'https://www.instagram.com/alejandrito.osorio?cnvx=ZnNodXpqMTlhMmNk&utm_source=qr', // URL completa: https://instagram.com/tu-cuenta
  },

  /** Cambia confirmed a true SOLO cuando el servicio sea real y escribe sus condiciones en text. */
  benefits: [
    { id: 'atencion', title: 'Atención personalizada', icon: 'headset', confirmed: false, text: '' },
    { id: 'garantia', title: 'Garantías', icon: 'shield', confirmed: false, text: '' },
    { id: 'entregas', title: 'Entregas', icon: 'truck', confirmed: false, text: '' },
    { id: 'pagos', title: 'Métodos de pago', icon: 'card', confirmed: false, text: '' },
    { id: 'asesoria', title: 'Asesoramiento', icon: 'chat', confirmed: false, text: '' },
  ],
};
