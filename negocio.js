import quesadilla from "./quesadilla-gigante.jpg";
import tostada from "./tostada-birria.jpg";
import torta from "./torta-birria.jpg";
import quesabirrias from "./quesabirrias.jpg";
import chilaquiles from "./chilaquiles-birria.jpg";

// ✏️ Datos del negocio (tomados de Google Maps)
export const negocio = {
  nombre: "Birriatlán",
  tipo: "Restaurante mexicano especializado en birria",
  direccion: "5 de Febrero 202A, Centro, 37000 León de los Aldama, Guanajuato, México",
  telefono: "477 528 8950",
  telefonoLink: "tel:+524775288950",
  whatsapp: "524775288950",
  horario: "Abierto hasta las 5:00 p.m.",
  precio: "$100 a $200 MXN por persona",
  calificacion: 4.3,
  resenas: 78,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Birriatl%C3%A1n+5+de+Febrero+202A+Centro+Le%C3%B3n+Guanajuato",
  mapsEmbed: "https://www.google.com/maps?q=Birriatl%C3%A1n,+5+de+Febrero+202A,+Centro,+37000+Le%C3%B3n+de+los+Aldama,+Gto.&output=embed",
};

// ✏️ Datos académicos del pie de página
export const datosAcademicos = {
  alumno: "Patricia Panduro Estrada",
  materia: "Desarrollo Web",
  profesor: "Mtro. Zeus Cobián",
  calendario: "2026B",
};

// ✏️ Menú: los precios no publicados se muestran como "Consultar precio"
export const platillos = [
  {
    id: "quesadilla-gigante",
    nombre: "Quesadilla gigante con birria",
    descripcion:
      "Una quesadilla grande, rellena de deliciosa birria y queso fundido, ideal para quienes buscan disfrutar de un antojo lleno de sabor.",
    precio: null,
    imagen: quesadilla,
    destacado: true,
  },
  {
    id: "quesabirrias",
    nombre: "Quesabirrias",
    descripcion: "Tortillas doradas con birria y queso fundido, acompañadas de su salsa.",
    precio: null,
    imagen: quesabirrias,
  },
  {
    id: "tostada-birria",
    nombre: "Tostada de birria",
    descripcion: "Tostada crujiente con birria jugosa, cebolla morada y un toque fresco.",
    precio: null,
    imagen: tostada,
  },
  {
    id: "torta-birria",
    nombre: "Torta de birria",
    descripcion: "Pan dorado relleno de birria y queso fundido para un antojo bien completo.",
    precio: null,
    imagen: torta,
  },
  {
    id: "chilaquiles-birria",
    nombre: "Chilaquiles con birria",
    descripcion: "Totopos con birria y queso gratinado, bañados con su consomé.",
    precio: null,
    imagen: chilaquiles,
  },
];
