import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuBookOpen,
  LuCircleHelp,
  LuLockKeyhole,
} from "react-icons/lu";
import "./Home.css";

function Home() {
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
    fetch(`${API_URL}/botones/areas`)
      .then((response) => {
        if (!response.ok) throw new Error("No se pudieron cargar las áreas");
        return response.json();
      })
      .then((data) => {
        setAreas(data);
      })
      .catch((error) => console.error("Error cargando las áreas:", error));
  }, []);

  return (
    <main className="home-page">
      <section className="home-hero">
        <Link className="hero-admin-link" to="/area-informatica/login">
          <LuLockKeyhole /> Acceso administrador
        </Link>
        <div className="hero-copy">
          <p className="eyebrow">Portal operativo</p>
          <h1>
            Nexo <span>Central</span>
          </h1>
          <p className="hero-description">
            Un portal centralizado para acceder a las herramientas, servicios y
            recursos digitales de una organización.
          </p>
        </div>
      </section>
      <section className="home-content">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explorar recursos</p>
            <h2>¿Qué necesitás abrir?</h2>
          </div>
          <Link className="quick-action" to="/telefonos-internos">
            <LuBookOpen />
            <span>
              <strong>Agenda de internos</strong>
              <small>Directorio telefónico</small>
            </span>
            <LuArrowRight />
          </Link>
        </div>
        <div className="area-grid">
          {areas.map((area) => (
            <Link
              className={`area-card`}
              to={area.href}
              key={area.href}
            >
              <span className="card-count">{area.count ?? "..."} módulos</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <span className="card-arrow">
                <LuArrowRight />
              </span>
            </Link>
          ))}
          <Link className="support-card" to="/ticket-informatica">
            <span className="support-icon">
              <LuCircleHelp />
            </span>
            <div>
              <h3>¿Necesitás ayuda?</h3>
              <p>Pedí un ticket a Informática y contanos qué sucede.</p>
            </div>
            <LuArrowRight className="support-arrow" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
