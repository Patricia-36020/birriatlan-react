import { Soup, Star } from "lucide-react";
import { platillos } from "./negocio";

function DishImage({ src, alt }) {
  if (!src) {
    return (
      <div className="dish-placeholder" role="img" aria-label={alt}>
        <Soup size={56} />
      </div>
    );
  }
  return <img src={src} alt={alt} />;
}

function Menu({ onOrdenar }) {
  const destacado = platillos.find((p) => p.destacado);
  const otros = platillos.filter((p) => !p.destacado);

  return (
    <section id="menu" className="section menu">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Menú</span>
          <h2>Nuestro menú</h2>
          <p>Descubre nuestros sabores y encuentra tu próximo antojo.</p>
        </div>

        <article className="dish-featured reveal">
          <div className="dish-img">
            <DishImage src={destacado.imagen} alt={destacado.nombre} />
          </div>
          <div className="dish-body">
            <span className="tag"><Star size={14} /> Platillo estrella</span>
            <h3>{destacado.nombre}</h3>
            <p>{destacado.descripcion}</p>
            <p className="price">{destacado.precio ?? "Consultar precio"}</p>
            <button className="btn btn-primary" onClick={() => onOrdenar(destacado.id)}>Ordenar</button>
          </div>
        </article>

        <div className="dish-grid">
          {otros.map((p) => (
            <article className="dish-card reveal" key={p.id}>
              <div className="dish-img">
                <DishImage src={p.imagen} alt={p.nombre} />
              </div>
              <div className="dish-body">
                <h3>{p.nombre}</h3>
                <p>{p.descripcion}</p>
                <div className="dish-footer">
                  <span className="price">{p.precio ?? "Consultar precio"}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => onOrdenar(p.id)}>Ordenar</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Menu;
