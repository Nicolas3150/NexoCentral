import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";
import Button from "../../components/Button/Button";
import ButtonGuardia from "../../components/ButtonGuardia/ButtonGuardia";
import PageNotFound from "../PageNotFound/PageNotFound";

import "./ListButton.css";

const sections = {
  "sistemas-internos": "1",
  "sistemas-provinciales": "2",
  "area-informatica": "3",
};

const ListButtons = () => {
  const [buttons, setButtons] = useState([]);
  const [area, setArea] = useState(null);
  const { section } = useParams();
  const endpoint = sections[section];

  useEffect(() => {
    if (!endpoint) return;
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      Promise.all([
        fetch(`${API_URL}/botones/area/${endpoint}`).then((res) => res.json()),
        fetch(`${API_URL}/botones/${endpoint}`).then((res) => res.json()),
      ]).then(([area, buttons]) => {
        setArea(area);
        setButtons(buttons);
      });
    } catch (error) {
      console.error("Error fetching buttons or area:", error);
    }
  }, [section, endpoint]);

  if (!endpoint) return <PageNotFound />;

  return (
    <main className="list-page">
      <header className="list-heading">
        <div>
          <Link className="list-back-link" to="/">
            <LuArrowLeft /> Volver al inicio
          </Link>
          <p className="list-eyebrow">Catálogo de recursos</p>
          <h1>{area?.title}</h1>
          <p>{area?.description}</p>
        </div>
        <span className="list-count">{buttons.length} accesos disponibles</span>
      </header>
      <div className="buttons-container">
        {buttons.map((item, i) => (
          <Button key={i} item={item} />
        ))}
      </div>
      <ButtonGuardia />
    </main>
  );
};

export default ListButtons;
