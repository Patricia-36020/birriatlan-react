import { Store, ShoppingBag, Bike } from "lucide-react";

const servicios = [
  { icono: Store, titulo: "Comer aquí", texto: "Disfruta nuestros platillos recién preparados en el restaurante." },
  { icono: ShoppingBag, titulo: "Para llevar", texto: "Ordena tus platillos favoritos y disfrútalos donde quieras." },
  { icono: Bike, titulo: "Entrega a domicilio", texto: "Disfruta el sabor de Birriatlán desde la comodidad de tu hogar." },
];

function Services() {
  return (
    <section className="section services">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow light">Servicios</span>
          <h2>Disfruta Birriatlán como prefieras</h2>
        </div>
        <div className="cards-3">
          {servicios.map(({ icono: Icono, titulo, texto }) => (
            <div className="service-card reveal" key={titulo}>
              <Icono size={36} />
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
