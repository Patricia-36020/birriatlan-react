import { ChefHat, UtensilsCrossed, HeartHandshake } from "lucide-react";

const valores = [
  { icono: ChefHat, titulo: "Sabor mexicano", texto: "Platillos preparados con el sabor tradicional de la birria." },
  { icono: UtensilsCrossed, titulo: "Porciones deliciosas", texto: "Comida abundante para quitarte el antojo." },
  { icono: HeartHandshake, titulo: "Atención para disfrutar", texto: "Un lugar para compartir con familia y amigos." },
];

function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Nosotros</span>
          <h2>En Birriatlán, el sabor es nuestra tradición</h2>
        </div>
        <div className="about-text reveal">
          <p>
            En Birriatlán nos encanta compartir el auténtico sabor de la birria mexicana. Creamos un espacio para
            disfrutar de platillos llenos de sabor, preparados para quienes buscan una comida deliciosa, abundante y
            con ese toque que hace especial cada visita.
          </p>
          <p>
            Ya sea que vengas a disfrutar con tu familia, amigos o simplemente a satisfacer tu antojo, queremos que
            cada visita se convierta en una experiencia llena de sabor.
          </p>
        </div>
        <div className="cards-3">
          {valores.map(({ icono: Icono, titulo, texto }) => (
            <div className="value-card reveal" key={titulo}>
              <div className="icon-circle"><Icono size={28} /></div>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
