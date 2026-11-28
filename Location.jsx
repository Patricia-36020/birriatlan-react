import { MapPin, Phone, Clock, Wallet } from "lucide-react";
import { negocio } from "./negocio";

function Location() {
  return (
    <section id="ubicacion" className="section location">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Ubicación</span>
          <h2>Encuéntranos</h2>
        </div>
        <div className="location-grid">
          <div className="location-info reveal">
            <p><MapPin /> <span>{negocio.direccion}</span></p>
            <p><Phone /> <span>{negocio.telefono}</span></p>
            <p><Clock /> <span>{negocio.horario}</span></p>
            <p><Wallet /> <span>{negocio.precio}</span></p>
            <div className="hero-buttons">
              <a href={negocio.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary">Cómo llegar</a>
              <a href={negocio.telefonoLink} className="btn btn-outline">Llamar</a>
            </div>
          </div>
          <div className="map reveal">
            <iframe
              title="Mapa de Birriatlán"
              src={negocio.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
