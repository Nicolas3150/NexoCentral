import { useMemo, useState } from "react";
import * as FiIcons from "react-icons/fi";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";
import * as LuIcons from "react-icons/lu";
import { LuCheck, LuSearch } from "react-icons/lu";
import "./IconPicker.css";

const libraries = [
  ["all", "Todos"],
  ["fi", "Feather"],
  ["fa", "FontAwesome"],
  ["md", "Material"],
  ["lu", "Lucide"]
];

const iconLibraries = [
  ["fi", FiIcons],
  ["fa", FaIcons],
  ["md", MdIcons],
  ["lu", LuIcons],
];

const availableIcons = iconLibraries.flatMap(([library, icons]) =>
  Object.entries(icons)
    .filter(
      ([name]) =>
        name.startsWith("Fi") || name.startsWith("Fa") || name.startsWith("Md") || name.startsWith("Lu"),
    )
    .filter(
      ([, Icon]) => typeof Icon === "object" || typeof Icon === "function",
    )
    .map(([name, Icon]) => ({
      value: `${library}:${name}`,
      label: name,
      library,
      Icon,
    })),
);

const getIcon = (value) => {
  const selected = availableIcons.find((icon) => icon.value === value);
  return selected?.Icon;
};

function IconPicker({ value, onChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLibrary, setSelectedLibrary] = useState("all");
  const SelectedIcon = getIcon(value);

  const filteredIcons = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return availableIcons
      .filter(
        (icon) => selectedLibrary === "all" || icon.library === selectedLibrary,
      )
      .filter((icon) => !term || icon.label.toLowerCase().includes(term))
      .slice(0, 60);
  }, [searchTerm, selectedLibrary]);

  return (
    <div className="icon-picker">
      <div className="icon-picker-selected">
        <span className="icon-picker-preview">
          {SelectedIcon ? <SelectedIcon /> : <LuCheck />}
        </span>
        <span>
          <small>Icono seleccionado</small>
          <strong>{value || "General"}</strong>
        </span>
      </div>
      <div className="icon-picker-filters">
        {libraries.map(([library, label]) => (
          <button
            type="button"
            className={selectedLibrary === library ? "active" : ""}
            onClick={() => setSelectedLibrary(library)}
            key={library}
          >
            {label}
          </button>
        ))}
      </div>
      <label className="icon-picker-search">
        <LuSearch />
        <input
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Buscar icono..."
        />
      </label>
      <div className="icon-picker-grid">
        {filteredIcons.map(({ value: iconValue, label, Icon }) => (
          <button
            type="button"
            className={value === iconValue ? "selected" : ""}
            onClick={() => onChange(iconValue)}
            title={label}
            key={iconValue}
          >
            <Icon />
            {value === iconValue && <LuCheck className="icon-picker-check" />}
          </button>
        ))}
      </div>
      {!filteredIcons.length && (
        <p className="icon-picker-empty">No se encontraron iconos.</p>
      )}
    </div>
  );
}

export { availableIcons, getIcon };
export default IconPicker;
