import { Star, Flame } from "lucide-react";
import quesadilla from "./quesadilla-gigante.jpg";
import { negocio } from "./negocio";

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-grid">
        <div className="hero-text reveal">
          <span className="tag">
            <Flame size={16} /> Especialidad en birria
          </span>
          <h1>
            El auténtico sabor <span>de la birria</span>
          </h1>
          <p>
            Tradición, sabor y mucho queso en cada bocado. Ven a disfrutar de la birria que conquista tu antojo.
          </p>
          <div className="hero-buttons">
            <a href="#menu" className="btn btn-primary">Ver menú</a>
            <a href="#pedidos" className="btn btn-outline">Haz tu pedido</a>
          </div>
          <div className="hero-rating">
            <Star size={20} fill="#E5AA53" color="#E5AA53" />
            <strong>{negocio.calificacion}</strong> en Google · {negocio.resenas} reseñas
          </div>
        </div>

        <div className="hero-image reveal">
          <img src={quesadilla} alt="Quesadilla gigante con birria de Birriatlán" />
          <div className="badge">El sabor que se disfruta</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
