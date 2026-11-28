import { useEffect, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { negocio, platillos } from "./negocio";

const inicial = {
  nombre: "",
  telefono: "",
  correo: "",
  platillo: "",
  cantidad: 1,
  servicio: "",
  solicitud: "Pedido",
  comentarios: "",
};

const servicios = ["Consumo en el restaurante", "Para llevar", "Entrega a domicilio"];

function validar(d) {
  const e = {};
  if (d.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo (mínimo 3 letras).";
  if (!/^\d{10}$/.test(d.telefono.replace(/\D/g, ""))) e.telefono = "Escribe un teléfono de 10 dígitos.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo)) e.correo = "Escribe un correo válido.";
  if (!d.platillo) e.platillo = "Selecciona un platillo.";
  if (!(Number(d.cantidad) > 0)) e.cantidad = "La cantidad debe ser mayor a 0.";
  if (!d.servicio) e.servicio = "Selecciona el tipo de servicio.";
  return e;
}

function OrderForm({ platilloInicial }) {
  const [datos, setDatos] = useState(inicial);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(null);

  useEffect(() => {
    if (platilloInicial) setDatos((d) => ({ ...d, platillo: platilloInicial }));
  }, [platilloInicial]);

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos({ ...datos, [name]: value });
    if (errores[name]) setErrores({ ...errores, [name]: undefined });
  };

  const enviar = (e) => {
    e.preventDefault();
    const err = validar(datos);
    setErrores(err);
    if (Object.keys(err).length === 0) {
      // Aquí se podría conectar un backend, correo o API en el futuro
      setEnviado({ ...datos });
    }
  };

  const nombrePlatillo = (id) => platillos.find((p) => p.id === id)?.nombre || "";

  if (enviado) {
    const mensaje = `Hola, soy ${enviado.nombre}. Me gustaría realizar un ${enviado.solicitud.toLowerCase()} de ${nombrePlatillo(
      enviado.platillo
    )}, cantidad ${enviado.cantidad}. Tipo de servicio: ${enviado.servicio}. Comentarios: ${enviado.comentarios || "ninguno"}.`;
    return (
      <section id="pedidos" className="section order">
        <div className="container">
          <div className="confirm reveal visible">
            <CheckCircle2 size={56} />
            <h2>¡Gracias por elegir Birriatlán!</h2>
            <p>Tu solicitud se registró correctamente. Nos pondremos en contacto contigo para confirmar los detalles.</p>
            <ul className="summary">
              <li><strong>Nombre:</strong> {enviado.nombre}</li>
              <li><strong>Solicitud:</strong> {enviado.solicitud}</li>
              <li><strong>Platillo:</strong> {nombrePlatillo(enviado.platillo)}</li>
              <li><strong>Cantidad:</strong> {enviado.cantidad}</li>
              <li><strong>Servicio:</strong> {enviado.servicio}</li>
              <li><strong>Contacto:</strong> {enviado.telefono} · {enviado.correo}</li>
            </ul>
            <p className="note">
              Nota: este sitio es una demostración académica; la solicitud no se envía automáticamente al restaurante.
              Puedes continuar tu pedido por WhatsApp.
            </p>
            <div className="hero-buttons center">
              <a
                className="btn btn-whatsapp"
                href={`https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} /> Continuar por WhatsApp
              </a>
              <button className="btn btn-outline" onClick={() => { setEnviado(null); setDatos(inicial); }}>
                Hacer otra solicitud
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const campo = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={datos[name]} onChange={cambiar} aria-invalid={!!errores[name]} {...props} />
      {errores[name] && <span className="error">{errores[name]}</span>}
    </div>
  );

  return (
    <section id="pedidos" className="section order">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Pedidos</span>
          <h2>Haz tu pedido o reserva</h2>
          <p>Cuéntanos qué se te antoja y nos pondremos en contacto contigo.</p>
        </div>

        <form className="form reveal" onSubmit={enviar} noValidate>
          <div className="form-grid">
            {campo("nombre", "Nombre completo", { placeholder: "Tu nombre" })}
            {campo("telefono", "Teléfono", { type: "tel", placeholder: "10 dígitos" })}
            {campo("correo", "Correo electrónico", { type: "email", placeholder: "tucorreo@ejemplo.com" })}

            <div className="field">
              <label htmlFor="platillo">Platillo</label>
              <select id="platillo" name="platillo" value={datos.platillo} onChange={cambiar} aria-invalid={!!errores.platillo}>
                <option value="">Selecciona un platillo</option>
                {platillos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
              </select>
              {errores.platillo && <span className="error">{errores.platillo}</span>}
            </div>

            {campo("cantidad", "Cantidad", { type: "number", min: 1 })}

            <div className="field">
              <label htmlFor="servicio">Tipo de servicio</label>
              <select id="servicio" name="servicio" value={datos.servicio} onChange={cambiar} aria-invalid={!!errores.servicio}>
                <option value="">Selecciona una opción</option>
                {servicios.map((s) => <option key={s}>{s}</option>)}
              </select>
              {errores.servicio && <span className="error">{errores.servicio}</span>}
            </div>
          </div>

          <fieldset className="radio-group">
            <legend>Tipo de solicitud</legend>
            {["Pedido", "Reservación"].map((s) => (
              <label key={s}>
                <input type="radio" name="solicitud" value={s} checked={datos.solicitud === s} onChange={cambiar} /> {s}
              </label>
            ))}
          </fieldset>

          <div className="field">
            <label htmlFor="comentarios">Comentarios o instrucciones especiales</label>
            <textarea id="comentarios" name="comentarios" rows="4" value={datos.comentarios} onChange={cambiar} placeholder="Ej. sin cebolla, extra consomé..." />
          </div>

          <button type="submit" className="btn btn-primary btn-block">Enviar solicitud</button>
        </form>
      </div>
    </section>
  );
}

export default OrderForm;
