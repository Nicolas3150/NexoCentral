import { Link } from "react-router-dom";
import { LuArrowUpRight, LuLayoutGrid } from "react-icons/lu";
import { getIcon } from "../IconPicker/IconPicker";
import "./Button.css";

const Button = ({ item }) => {
  const Icon = getIcon(item.icono) || LuLayoutGrid;

  return (
    <Link
      to={item.href}
      className="card"
      target={item.blanck ? "_blank" : "_self"}
      rel={item.blanck ? "noreferrer" : undefined}
    >
      <span className="button">
        <Icon className="button-icon" />
        <span className="button-label">
          <strong>{item.h3}</strong>
          <LuArrowUpRight />
        </span>
      </span>
    </Link>
  );
};

export default Button;
