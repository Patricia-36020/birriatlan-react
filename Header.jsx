import { useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import Logo from "./Logo";

const enlaces = [
  { id: "inicio", texto: "Inicio" },
  { id: "nosotros", texto: "Nosotros" },
  { id: "menu", texto: "Menú" },
  { id: "opiniones", texto: "Opiniones" },
  { id: "ubicacion", texto: "Ubicación" },
  { id: "pedidos", texto: "Pedidos" },
];

function Header() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#inicio" className="brand" onClick={() => setAbierto(false)}>
          <Logo />
          <span className="brand-name">Birriatlán</span>
        </a>

        <button
          className="menu-toggle"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? <X size={28} /> : <MenuIcon size={28} />}
        </button>

        <nav className={`nav ${abierto ? "nav-open" : ""}`} aria-label="Navegación principal">
          {enlaces.map((e) => (
            <a key={e.id} href={`#${e.id}`} onClick={() => setAbierto(false)}>
              {e.texto}
            </a>
          ))}
          <a href="#pedidos" className="btn btn-primary btn-sm" onClick={() => setAbierto(false)}>
            Ordenar ahora
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
