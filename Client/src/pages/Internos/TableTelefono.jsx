import DataTable from "react-data-table-component";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuBookOpen, LuSearch } from "react-icons/lu";
import Loader from "../../components/Loader/Loader";
import "./TableTelefono.css";

const TableTelofono = () => {
  const [teledonosDB, setTeledonosDB] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
    fetch(`${API_URL}/telefonos`)
      .then((response) => response.json())
      .then((data) => {
        setTeledonosDB(data.telefonos);
        setRecords(data.telefonos);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const columns = [
    {
      name: "Servicio",
      selector: (row) =>
        row.servicio && row.subservicio
          ? row.servicio + " - " + row.subservicio
          : row.detalle,
      sortable: true,
      wrap: true,
      minWidth: "40vw",
    },
    {
      name: "Interno",
      selector: (row) => row.numero,
      sortable: true,
      minWidth: "10vw",
    },
    {
      name: "Detalle",
      selector: (row) => row.detalle,
      sortable: true,
      wrap: true,
      minWidth: "20vw",
    },
    {
      name: "Ubicación",
      selector: (row) =>
        row.planta && row.bloque
          ? "PLANTA " + row.planta + " - " + "BLOQUE " + row.bloque
          : "No especificada",
      sortable: true,
      wrap: true,
      minWidth: "20vw",
    },
  ];

  const handleChange = (e) => {
    const filteredRecord = teledonosDB.filter((record) => {
      return (
        record.servicio?.toLowerCase().includes(e.target.value.toLowerCase()) ||
        record.subservicio
          ?.toLowerCase()
          .includes(e.target.value.toLowerCase()) ||
        record.numero.toString().includes(e.target.value) ||
        (record.detalle != null &&
          record.detalle.toLowerCase().includes(e.target.value.toLowerCase()))
      );
    });
    setRecords(filteredRecord);
  };

  const paginationComponentOptions = {
    rowsPerPageText: "Filas por página",
    rangeSeparatorText: "de",
    selectAllRowsItem: true,
    selectAllRowsItemText: "Todas",
  };

  return (
    <>
      <main className="phone-page">
        <div className="phone-heading">
          <div>
            <Link className="back-link" to="/">
              <LuArrowLeft /> Volver al inicio
            </Link>
            <h1>
              <LuBookOpen /> Agenda de internos
            </h1>
          </div>
          <div className="container-search">
            <LuSearch aria-hidden="true" />
            <input
              placeholder="Buscar servicio, interno o ubicación..."
              type="text"
              id="search"
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="container-telefonos">
          <div className="container-table">
            <DataTable
              columns={columns}
              data={records}
              pagination
              paginationComponentOptions={paginationComponentOptions}
              fixedHeader
              progressPending={loading}
              progressComponent={<Loader />}
              fixedHeaderScrollHeight
              noDataComponent={<h2>No se encontraron resultados.</h2>}
              paginationRowsPerPageOptions={[10, 15, 20, 25, 30, 50, 100]}
              paginationPerPage={25}
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default TableTelofono;
