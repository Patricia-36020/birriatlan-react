import { useState } from "react";
import Header from "./Header";
import Hero from "./Hero";
import About from "./About";
import Menu from "./Menu";
import Services from "./Services";
import Reviews from "./Reviews";
import Location from "./Location";
import OrderForm from "./OrderForm";
import Footer from "./Footer";
import useReveal from "./useReveal";

function App() {
  const [platilloSeleccionado, setPlatilloSeleccionado] = useState("");
  useReveal();

  const ordenar = (id) => {
    setPlatilloSeleccionado(id);
    document.getElementById("pedidos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu onOrdenar={ordenar} />
        <Services />
        <Reviews />
        <Location />
        <OrderForm platilloInicial={platilloSeleccionado} />
      </main>
      <Footer />
    </>
  );
}

export default App;
