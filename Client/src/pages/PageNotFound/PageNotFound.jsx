import { Link } from "react-router-dom";
import "./PageNotFound.css";

const NotFound = () => {
  return (
    <div
      className="not-found-container"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "6rem", margin: 0 }}>404</h1>
      <h2 style={{ margin: "1rem 0" }}>Página no encontrada</h2>
      <p>La página que buscas no existe o fue movida.</p>
      <Link to="/" style={{ color: "#007bff", textDecoration: "underline" }}>
        Volver al inicio
      </Link>
    </div>
  );
};

export default NotFound;
