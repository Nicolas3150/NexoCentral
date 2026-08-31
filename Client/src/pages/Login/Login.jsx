import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

import "./Login.css";
import { authenticate } from "../../components/auth/auth";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.message || "Error al iniciar sesión");
        return;
      }

      const data = await response.json();
      authenticate(data.accessToken);
      navigate("/area-informatica/admin");
    } catch (err) {
      console.log("Error al conectar con el servidor");
      console.error(err);
    }
  };

  return (
    <div className="login-container">
      <div className="form-login-container">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Usuario</Form.Label>
            <Form.Control
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          {error ? <p className="error-login">{error}</p> : ""}
          <Button variant="primary" type="submit">
            Iniciar sesion
          </Button>
        </Form>
        <p className="demo-hint">
          Demo: usuario <strong>admin</strong> / contraseña <strong>admin</strong>
        </p>
      </div>
      <Link to="/" className="back-to-home">
        Volver al inicio
      </Link>
    </div>
  );
}
