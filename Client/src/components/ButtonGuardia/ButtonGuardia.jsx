import { useNavigate } from "react-router-dom";
import { LuCircleHelp } from "react-icons/lu";
import "./ButtonGuardia.css";

const ButtonGuardia = () => {
  const navigate = useNavigate();
  const handleClick = () => navigate("/ticket-informatica");

  return (
    <button
      className="button-guardia"
      onClick={handleClick}
      aria-label="Pedir ticket a Informática"
    >
      <LuCircleHelp />
      <span className="button-guardia-text">Pedir ticket</span>
    </button>
  );
};

export default ButtonGuardia;
