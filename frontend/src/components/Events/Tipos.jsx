//intentando simplificar

import { useState, useRef } from "react";

export default function Tipos(props) {
  const [menuValue, menuNext] = useState(true);
  const searchElement = useRef();
  function handleSubmit(event) {
    event.preventDefault();
    setSearchTerm(searchElement.current.value);
  }

  function handleMenu() {
    menuNext((prev) => !prev);
  }
  return (
    <>
      <div onClick={handleMenu} className={"dropdown"}>
        Todo
        <i className="fa-solid fa-chevron-down"></i>
        {!menuValue && (
          <ul className={` ${menuValue ? "dropdown-list" : "open"}`}>
            <li className="dropdown-list-item">{props.id1}</li>
            <li className="dropdown-list-item">{props.id2}</li>
            <li className="dropdown-list-item">{props.id3}</li>
          </ul>
        )}
      </div>
      <input type="search" placeholder="Buscar" ref={searchElement} />
      <button>🔎</button>
    </>
  );
}
