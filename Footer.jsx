import Logo from "./Logo";
import cucei from "./cucei-blanco.png";
import { negocio, datosAcademicos } from "./negocio";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <Logo size={40} />
            <span className="brand-name">Birriatlán</span>
          </div>
          <p>{negocio.tipo}</p>
          <p>{negocio.direccion}</p>
          <p>Tel. {negocio.telefono}</p>
        </div>

        <nav aria-label="Navegación del pie de página">
          <h4>Navegación</h4>
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#menu">Menú</a>
          <a href="#opiniones">Opiniones</a>
          <a href="#ubicacion">Ubicación</a>
          <a href="#pedidos">Pedidos</a>
        </nav>

        <div className="academic">
          <img src={cucei} alt="Logo de CUCEI" />
          <div>
            <h4>Información académica</h4>
            <p><strong>Alumna:</strong> {datosAcademicos.alumno}</p>
            <p><strong>Materia:</strong> {datosAcademicos.materia}</p>
            <p><strong>Profesor:</strong> {datosAcademicos.profesor}</p>
            <p><strong>Calendario:</strong> {datosAcademicos.calendario}</p>
            <p>CUCEI – Universidad de Guadalajara</p>
          </div>
        </div>
      </div>
      <p className="footer-bottom">Proyecto académico — Sitio web demostrativo.</p>
    </footer>
  );
}

export default Footer;
