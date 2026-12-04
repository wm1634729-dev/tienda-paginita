// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [
  {
    id: 1,
    nombre: "Sombrero de paja toquilla",
    categoria: "Sombreros",
    precio: 45.0,
    imagen: "/img/sombrero.svg",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Jarrón de cerámica",
    categoria: "Cerámica",
    precio: 28.5,
    imagen: "/img/jarron.svg",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Aretes de filigrana",
    categoria: "Joyería",
    precio: 35.0,
    imagen: "/img/aretes.svg",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    destacado: true,
  },
  {
    id: 4,
    nombre: "Macana de Gualaceo",
    categoria: "Textiles",
    precio: 60.0,
    imagen: "/img/poncho.svg",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    destacado: false,
  },
  {
    id: 5,
    nombre: "Taza de barro",
    categoria: "Cerámica",
    precio: 8.75,
    imagen: "/img/taza.svg",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    destacado: false,
  },
  {
    id: 6,
    nombre: "Bolso de paja",
    categoria: "Accesorios",
    precio: 22.0,
    imagen: "/img/bolso.svg",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    destacado: false,
  },
  // --- 3 PRODUCTOS NUEVOS (PARTE B) ---
  {
    id: 7,
    nombre: "Café de altura del Austro",
    categoria: "Gastronomía", // Categoría nueva
    precio: 12.5,
    imagen: "/img/cafe.jpg",
    descripcion: "Café molido de fincas locales con notas suaves y aromáticas.",
    destacado: true,
  },
  {
    id: 8,
    nombre: "Miel pura de montaña",
    categoria: "Gastronomía",
    precio: 9.0,
    imagen: "/img/miel.jpg",
    descripcion: "Miel multiflora cosechada de forma artesanal en el sur del país.",
    destacado: false,
  },
  {
    id: 9,
    nombre: "Cinturón trenzado de cuero",
    categoria: "Accesorios",
    precio: 26.0,
    imagen: "/img/cinturon.png",
    descripcion: "Elaborado en cuero resistente con hebilla metálica clásica.",
    destacado: false,
  },
];