import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuCheck, LuCircleHelp, LuSend } from "react-icons/lu";
import "./TicketInformatica.css";

const initialForm = {
  name: "",
  area: "",
  subject: "",
  detail: "",
  priority: "normal",
};

function TicketInformatica() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  const handleChange = ({ target }) =>
    setForm((current) => ({ ...current, [target.name]: target.value }));
  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <main className="ticket-page">
      <section className="ticket-layout">
        <div className="ticket-intro">
          <Link className="back-link" to="/">
            <LuArrowLeft /> Volver al inicio
          </Link>
          <span className="ticket-mark">
            <LuCircleHelp />
          </span>
          <p className="eyebrow">Mesa de ayuda</p>
          <h1>
            Pedí ayuda a <span>Informática.</span>
          </h1>
          <p>
            Contanos qué necesitás y el equipo va a recibir tu solicitud para
            darle seguimiento.
          </p>
          <div className="ticket-note">
            <strong>Tiempo de respuesta</strong>
            <span>Las solicitudes se revisan durante la jornada laboral.</span>
          </div>
        </div>
        <div className="ticket-form-wrap">
          {sent ? (
            <div className="ticket-success">
              <span>
                <LuCheck />
              </span>
              <p className="eyebrow">Solicitud recibida</p>
              <h2>Tu ticket fue enviado.</h2>
              <p>
                Gracias, {form.name || "tu solicitud"}. Informática ya tiene los
                datos para ayudarte.
              </p>
              <Link className="primary-button" to="/">
                <LuArrowLeft /> Volver al inicio
              </Link>
            </div>
          ) : (
            <form className="ticket-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <h2>Nueva solicitud</h2>
                <span>Todos los campos son importantes</span>
              </div>
              <label>
                Nombre y apellido
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Ej. María González"
                />
              </label>
              <label>
                Área / servicio
                <select
                  required
                  name="area"
                  value={form.area}
                  onChange={handleChange}
                >
                  <option value="">Seleccionar área</option>
                  <option>Guardia</option>
                  <option>Administración</option>
                  <option>Consultorios externos</option>
                  <option>Internación</option>
                  <option>Otra área</option>
                </select>
              </label>
              <label>
                Asunto
                <input
                  required
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="¿Con qué necesitás ayuda?"
                />
              </label>
              <label>
                Detalle
                <textarea
                  required
                  name="detail"
                  value={form.detail}
                  onChange={handleChange}
                  placeholder="Describí el problema o pedido"
                  rows="4"
                />
              </label>
              <fieldset>
                <legend>Prioridad</legend>
                <div className="priority-options">
                  {[
                    ["normal", "Normal"],
                    ["alta", "Alta"],
                    ["urgente", "Urgente"],
                  ].map(([value, label]) => (
                    <label
                      className={
                        form.priority === value ? "priority active" : "priority"
                      }
                      key={value}
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={value}
                        checked={form.priority === value}
                        onChange={handleChange}
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button className="primary-button" type="submit">
                <LuSend /> Enviar ticket
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

export default TicketInformatica;
