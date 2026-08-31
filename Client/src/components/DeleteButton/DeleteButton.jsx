import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import InputGroup from "react-bootstrap/InputGroup";
import { getToken } from "../auth/auth";
import { FaTrashAlt } from "react-icons/fa";
import { fetchWithAuth } from "../../api/api.js";

function DeleteButton(item) {
  const [show, setShow] = useState(false);
  const handleClose = async () => setShow(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

      const response = await fetchWithAuth(
        `${API_URL}/botones/${item.selectedOption}/${item.row.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.log(errorData.message);
        return;
      }
      if (item.refreshButtons) {
        await item.refreshButtons(); // Usa await para asegurar que termine antes de cerrar el modal
      }
      setShow(false);
    } catch (error) {
      console.log("error:", error);
    }
  };

  const handleShow = () => setShow(true);

  return (
    <>
      <Button variant="danger" onClick={handleShow}>
        <FaTrashAlt />
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Eliminar</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <InputGroup className="mb-3">
              <InputGroup.Text id="basic-addon1">Descripción</InputGroup.Text>
              <Form.Control
                placeholder="Descripcion..."
                aria-label="descripcion"
                aria-describedby="basic-addon1"
                name="descripcion"
                value={item.row.h3}
                readOnly
              />
            </InputGroup>
            <InputGroup className="mb-3">
              <InputGroup.Text id="basic-addon1">Link</InputGroup.Text>
              <Form.Control
                placeholder="Link..."
                aria-label="link"
                aria-describedby="basic-addon1"
                name="link"
                value={item.row.href}
                readOnly
              />
            </InputGroup>
            <Form.Check
              type="switch"
              id="custom-switch"
              label="Blanck"
              name="blanck"
              checked={item.row.blanck}
              disabled
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cerrar
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Aceptar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default DeleteButton;
