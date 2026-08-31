import DataTable from "react-data-table-component";
import { useState, useEffect, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Form from "react-bootstrap/Form";
import Loader from "../../components/Loader/Loader";
import { Table, Button } from "react-bootstrap";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { getToken } from "../auth/auth";
import { fetchWithAuth } from "../../api/api.js";

import "./TableButtonAdmin.css";
import EditButton from "../EditButton/EditButton";
import DeleteButton from "../DeleteButton/DeleteButton";
import AddButton from "../AddButton/AddButton";
import { getIcon } from "../IconPicker/IconPicker";
import { LuLayoutGrid } from "react-icons/lu";

const TableButtonAdmin = () => {
  const [buttons, setButtons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState("1");

  const fetchButtons = useCallback(async () => {
    setLoading(true);
    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      const response = await fetch(`${API_URL}/botones/${selectedOption}`);
      if (!response.ok) {
        throw new Error("Error fetching buttons");
      }
      const data = await response.json();
      setButtons(data);
    } catch (error) {
      console.error("Error fetching buttons:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedOption]);

  useEffect(() => {
    fetchButtons();
  }, [fetchButtons]);

  const moveButton = async (id, direction) => {
    try {
      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:8000/api";
      const response = await fetchWithAuth(
        `${API_URL}/botones/orden/${selectedOption}/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify({ direction }),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error al cambiar el orden:", errorData.message);
        return;
      }

      // Actualizamos el estado directamente en el frontend para evitar la recarga
      setButtons((prevButtons) => {
        const updatedButtons = [...prevButtons];
        const currentIndex = updatedButtons.findIndex(
          (button) => button.id === id,
        );

        if (currentIndex === -1) return prevButtons;

        const newIndex =
          direction === "up" ? currentIndex - 1 : currentIndex + 1;

        if (newIndex < 0 || newIndex >= updatedButtons.length) {
          return prevButtons;
        }

        const [movedButton] = updatedButtons.splice(currentIndex, 1);
        updatedButtons.splice(newIndex, 0, movedButton);

        // Opcional: Reajustamos la propiedad 'orden' en el frontend para reflejar el cambio
        // Aunque el backend es la fuente de verdad, esto asegura que la vista sea consistente.
        updatedButtons.forEach((button, index) => {
          button.orden = index + 1;
        });

        return updatedButtons;
      });
    } catch (error) {
      console.error("Error en la red o el servidor:", error);
    }
  };

  const columns = [
    {
      name: "Orden",
      cell: (row, index) => (
        <div className="d-flex flex-row align-items-center">
          <Button
            variant="light"
            size="sm"
            onClick={() => moveButton(row.id, "up")}
            disabled={index === 0}
            className="mb-1"
          >
            <FaArrowUp />
          </Button>
          <span className="orden-text">{row.orden}</span>
          <Button
            variant="light"
            size="sm"
            onClick={() => moveButton(row.id, "down")}
            disabled={index === buttons.length - 1}
            className="mt-1"
          >
            <FaArrowDown />
          </Button>
        </div>
      ),
      center: true,
      width: "10%",
      sortable: true,
    },
    {
      name: "Descripción",
      cell: (row) => {
        const Icon = getIcon(row.icono) || LuLayoutGrid;
        return (
          <div className="admin-button-name">
            <Icon />
            <span>{row.h3}</span>
          </div>
        );
      },
      sortable: true,
      wrap: true,
      width: "20%",
    },
    {
      name: "Link",
      selector: (row) => (
        <a href={row.href} target="_blank" rel="noopener noreferrer">
          {row.href}
        </a>
      ),
      grow: 2,
      width: "30%",
      style: { whiteSpace: "normal" },
    },
    {
      name: "Nueva pestaña",
      selector: (row) => (row.blanck ? "Sí" : "No"),
      sortable: true,
      center: true,
      width: "20%",
    },
    {
      name: "Acciones",
      cell: (row) => (
        <div className="admin-actions">
          <EditButton
            row={row}
            selectedOption={selectedOption}
            refreshButtons={fetchButtons}
          />
          <DeleteButton
            row={row}
            selectedOption={selectedOption}
            refreshButtons={fetchButtons}
          />
        </div>
      ),
      width: "20%", // Ancho ajustado para los nuevos botones
      center: true,
    },
  ];

  const paginationComponentOptions = {
    rowsPerPageText: "Filas por página",
    rangeSeparatorText: "de",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Todas",
  };

  return (
    <>
      <div className="container-table-botones">
        <AddButton
          selectedOption={selectedOption}
          refreshButtons={fetchButtons}
        />
        <Form.Select
          onChange={(e) => setSelectedOption(e.target.value)}
          value={selectedOption}
          className="mb-3 select-table-botones"
          aria-label="Seleccionar tipo de botón"
        >
          <option value="1">Sistemas internos</option>
          <option value="2">Sistemas provinciales</option>
          <option value="3">Informática</option>
        </Form.Select>
        <DataTable
          columns={columns}
          data={buttons}
          pagination
          paginationComponentOptions={paginationComponentOptions}
          fixedHeader
          progressPending={loading}
          progressComponent={<Loader />}
          fixedHeaderScrollHeight
          noDataComponent={<h2>No se encontraron resultados.</h2>}
          paginationRowsPerPageOptions={[10, 15, 20, 25, 30, 50, 100]}
          paginationPerPage={100}
        />
      </div>
    </>
  );
};

export default TableButtonAdmin;
