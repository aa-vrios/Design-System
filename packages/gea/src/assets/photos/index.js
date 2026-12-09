// Fotos de ejemplo para las historias del Storybook (no se incluyen en el
// paquete: ningún componente las importa). Fotos de Unsplash vía Lorem Picsum,
// licencia Unsplash (uso libre, sin atribución obligatoria); créditos en
// CREDITS.md. En los proyectos, usar las fotos reales del alojamiento.
import livingComedor from "./living-comedor.jpg";
import dormitorio from "./dormitorio.jpg";
import balcon from "./balcon.jpg";
import cabanaBosque from "./cabana-bosque.jpg";
import muelleLago from "./muelle-lago.jpg";
import casonaCampo from "./casona-campo.jpg";
import muelleMar from "./muelle-mar.jpg";
import fachada from "./fachada.jpg";
import casaBlanca from "./casa-blanca.jpg";
import habitacion from "./habitacion.jpg";
import costa from "./costa.jpg";
import lagoMontanas from "./lago-montanas.jpg";

export const PHOTOS = [
  { src: cabanaBosque, alt: "Cabaña de madera en el bosque" },
  { src: livingComedor, alt: "Living comedor con mesa de madera" },
  { src: dormitorio, alt: "Dormitorio con taza sobre la mesa de luz" },
  { src: balcon, alt: "Balcón con vista a los árboles" },
  { src: muelleLago, alt: "Muelle sobre un lago entre montañas" },
  { src: casonaCampo, alt: "Casona en el campo rodeada de cipreses" },
  { src: muelleMar, alt: "Muelle con escalera al agua" },
  { src: fachada, alt: "Fachada con puerta verde" },
  { src: casaBlanca, alt: "Casa blanca con terraza y vista al mar" },
  { src: habitacion, alt: "Habitación con escritorio junto a la ventana" },
  { src: costa, alt: "Costa con acantilados y mar" },
  { src: lagoMontanas, alt: "Lago con montañas al atardecer" },
];

// `n` fotos a partir de la posición `from` (vuelve al principio si hace falta).
export const photos = (n, from = 0) => Array.from({ length: n }, (_, i) => PHOTOS[(from + i) % PHOTOS.length]);
