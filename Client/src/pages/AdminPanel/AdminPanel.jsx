import TableButtonAdmin from "../../components/TableButtonsAdmin/TableButtonAdmin";
import { Link } from "react-router-dom";
import { LuArrowLeft, LuShieldCheck } from "react-icons/lu";
import "./AdminPanel.css";

export default function AdminPanel() {
  return (
    <div className="admin-page">
      <header className="admin-heading">
        <div>
          <Link className="admin-back-link" to="/"><LuArrowLeft /> Volver al inicio</Link>
          <p className="admin-eyebrow"><LuShieldCheck /> Área restringida</p>
          <h1>Panel de administración</h1>
          <p>Gestioná los accesos disponibles en el portal.</p>
        </div>
      </header>
      <TableButtonAdmin />
    </div>
  );
}
