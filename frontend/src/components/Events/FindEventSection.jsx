import { useState, useRef, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchEvents } from "../../util/http";
import LoadingIndicator from "../UI/LoadingIndicator";
import ErrorBlock from "../UI/ErrorBlock";
import EventItem from "./EventItem";
import { useNavigate } from "react-router-dom";

export default function FindEventSection() {
  const [propiedad, nuevoTipo] = useState("casa");
  const [classNone, setClass] = useState(false);

  const searchElement = useRef();
  const dropdownRef = useRef();

  const navigate = useNavigate();

  const handleClass = () => {
    setClass((prev) => !prev);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const term = searchElement.current.value;

    if (propiedad === "todas") {
    navigate(`/search?search=${term}`);
  } else {
    navigate(`/search?search=${term}&propiedad=${propiedad}`);
  }
};

  // Manejar clics fuera del dropdown
  function handleOutsideClick(event) {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setClass(false);
    }
  }

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  function menuHandler(option, event) {
    event.stopPropagation();
    nuevoTipo(option);
    setClass(false); // Cierra el menú al seleccionar una opción
  }

  const INMUEBLES = {
    casa: {
      sentence: "Casas",
    },
    departamento: {
      sentence: "Departamentos",
    },
    terrenos: {
      sentence: "Terrenos",
    },
    todas: {
      sentence: "Todas",
    },
  };

  const form = (
    <form onSubmit={handleSubmit} id="search-form">
      <div
        onClick={handleClass}
        className="dropdown"
        ref={dropdownRef} // Asocia el dropdown al ref
      >
        <i className="fa-solid fa-chevron-down"></i>
        {INMUEBLES[propiedad].sentence}
        <ul className={`dropdown-list ${classNone ? "open" : ""}`}>
          {Object.keys(INMUEBLES).map((key) => (
            <li
              key={key}
              className="dropdown-list-item"
              onClick={(event) => menuHandler(key, event)}
            >
              {INMUEBLES[key].sentence}
            </li>
          ))}
        </ul>
      </div>
      <input
        type="search"
        placeholder="Ingresa una ubicación, ciudad, codigo postal, etc..."
        ref={searchElement}
        required
      ></input>
      <button>
        {<i className="fa fa-search fa-lg" aria-hidden="true"></i>}
      </button>
    </form>
  );

  let content;

  return (
    <section className="content-section " id="all-events-section">
      {form}
    </section>
  );
}
