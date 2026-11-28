import { Star, StarHalf, MessageCircle } from "lucide-react";
import { negocio } from "./negocio";

// Textos genéricos de ejemplo (no son reseñas reales de clientes)
const ejemplos = [
  "Espacio para mostrar la opinión de un cliente sobre la quesadilla gigante.",
  "Espacio para mostrar la opinión de un cliente sobre el servicio a domicilio.",
  "Espacio para mostrar la opinión de un cliente sobre el ambiente del lugar.",
];

function Reviews() {
  return (
    <section id="opiniones" className="section reviews">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Opiniones</span>
          <h2>Nuestros clientes hablan del sabor</h2>
        </div>

        <div className="rating-box reveal">
          <span className="rating-number">{negocio.calificacion}</span>
          <div>
            <div className="stars" aria-label={`${negocio.calificacion} de 5 estrellas`}>
              {[1, 2, 3, 4].map((i) => <Star key={i} size={26} fill="#E5AA53" color="#E5AA53" />)}
              <StarHalf size={26} fill="#E5AA53" color="#E5AA53" />
            </div>
            <p>{negocio.resenas} reseñas en Google</p>
          </div>
        </div>

        <div className="cards-3">
          {ejemplos.map((t, i) => (
            <div className="review-card reveal" key={i}>
              <MessageCircle size={24} />
              <p>{t}</p>
              <small>Reseña demostrativa</small>
            </div>
          ))}
        </div>

        <div className="center reveal">
          <a href={negocio.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
            Ver reseñas en Google
          </a>
        </div>
      </div>
    </section>
  );
}

export default Reviews;
