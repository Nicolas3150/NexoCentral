import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import InputGroup from "react-bootstrap/InputGroup";
import { getToken, logout } from "../../components/auth/auth.js";
import { fetchWithAuth } from "../../api/api.js";
import "./AddButton.css";
import IconPicker from "../IconPicker/IconPicker";

function AddButton({ selectedOption, refreshButtons }) {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [buyer, setBuyer] = useState({
    descripcion: "",
    link: "",
    blanck: false,
    icono: "layout-grid",
  });
  const [selectedOptionState, setSelectedOption] = useState(selectedOption);

  useEffect(() => {
    setSelectedOption(selectedOption);
  }, [selectedOption, show]);

  const handleClose = () => setShow(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        descripcion: buyer.descripcion,
        link: buyer.link,
        blanck: buyer.blanck,
        icono: buyer.icono,
      };

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      const response = await fetchWithAuth(
        `${API_URL}/botones/${selectedOptionState}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.log(errorData.message);
        return;
      }
      setShow(false);
      setBuyer({
        descripcion: "",
        link: "",
        blanck: false,
        icono: "layout-grid",
      });
      if (refreshButtons) {
        await refreshButtons();
      }
    } catch (error) {
      console.log("error:", error);
    }
  };

  const handleShow = () => setShow(true);
  const { descripcion, link, blanck, icono } = buyer;

  const handleInputChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
  };

  const handleBlanckChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.checked });
  };

  const handleLogout = () => {
    logout();
    navigate("/area-informatica/login");
  };

  return (
    <>
      <div className="container-botones">
        <Button
          variant="outline-danger"
          size="sm"
          className="btn-logout"
          onClick={handleLogout}
        >
          Cerrar sesión
        </Button>

        <Button
          variant="success"
          onClick={handleShow}
          className="btn-add-button"
        >
          Agregar nuevo boton
        </Button>
      </div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Agregar</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Select
            onChange={(e) => setSelectedOption(e.target.value)}
            value={selectedOptionState}
            className="mb-3"
            aria-label="Seleccionar tipo de botón"
          >
            <option value="1">Sistemas internos</option>
            <option value="2">Sistemas provinciales</option>
            <option value="3">Informática</option>
          </Form.Select>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Icono</Form.Label>
              <IconPicker value={icono} onChange={(newIcon) => setBuyer((current) => ({ ...current, icono: newIcon }))} />
            </Form.Group>
            <InputGroup className="mb-3">
              <InputGroup.Text id="basic-addon1">Descripción</InputGroup.Text>
              <Form.Control
                placeholder="Descripcion..."
                aria-label="descripcion"
                aria-describedby="basic-addon1"
                name="descripcion"
                value={descripcion}
                onChange={handleInputChange}
              />
            </InputGroup>
            <InputGroup className="mb-3">
                <InputGroup.Text id="basic-addon1">Link</InputGroup.Text>
                <Form.Control
                  placeholder="Link..."
                  aria-label="link"
                  aria-describedby="basic-addon1"
                  name="link"
                  value={link}
                  onChange={handleInputChange}
                />
            </InputGroup>
            <Form.Check // prettier-ignore
              type="switch"
              id="custom-switch"
              label="Abrir en nueva pestaña"
              name="blanck"
              checked={blanck}
              onChange={handleBlanckChange}
            />
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Cerrar
              </Button>
              <Button variant="primary" type="submit">
                Guardar
              </Button>
            </Modal.Footer>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default AddButton;
