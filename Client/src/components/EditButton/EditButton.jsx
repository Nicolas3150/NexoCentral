import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import InputGroup from "react-bootstrap/InputGroup";
import { getToken } from "../auth/auth";
import { FaPencilAlt } from "react-icons/fa";
import { fetchWithAuth } from "../../api/api.js";
import IconPicker from "../IconPicker/IconPicker";

function EditButton(item) {
  const [show, setShow] = useState(false);
  const [buyer, setBuyer] = useState({
    descripcion: item.row.h3,
    link: item.row.href,
    blanck: item.row.blanck ? true : false,
    icono: item.row.icono || "layout-grid",
  });

  // Este useEffect es crucial para resetear el estado del modal cuando se abre
  // asegurando que los valores del formulario sean los del ítem correcto
  useEffect(() => {
    setBuyer({
      descripcion: item.row.h3,
      link: item.row.href,
      blanck: item.row.blanck ? true : false,
      icono: item.row.icono || "layout-grid",
    });
  }, [show, item.row]);

  const handleClose = () => setShow(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        descripcion: buyer.descripcion,
        link: buyer.link,
        blanck: buyer.blanck,
        icono: buyer.icono,
        orden: item.row.orden,
      };

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      const response = await fetchWithAuth(
        `${API_URL}/botones/${item.selectedOption}/${item.row.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.log(errorData.message);
        return;
      }
      setShow(false);
      if (item.refreshButtons) {
        await item.refreshButtons();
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

  return (
    <>
      <Button variant="warning" onClick={handleShow}>
        <FaPencilAlt />
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Editar</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Icono</Form.Label>
              <IconPicker
                value={icono}
                onChange={(newIcon) =>
                  setBuyer((current) => ({ ...current, icono: newIcon }))
                }
              />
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
              label="Blanck"
              name="blanck"
              checked={blanck}
              onChange={handleBlanckChange}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cerrar
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Guardar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default EditButton;
