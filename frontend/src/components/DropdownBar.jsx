import { useState, useRef } from "react";

export default function DropdownBar({ outputData, selectedData, starter }) {
  const [selected, setSelected] = useState(selectedData || starter);
  const [isClosed, setIsClosed] = useState(true);
  const currentRooms = useRef("");
  const toggleDropdown = () => {
    setIsClosed(!isClosed);
  };

  const selectedOption = (option) => {
    currentRooms.current = option;
    setIsClosed(true);
  };

  return (
    <div className="container_dropdown-compo">
      <div className="dropdown-compo" onClick={toggleDropdown}>
        <span>{selected}</span>
        <i style={{ paddingLeft: "1rem" }} className="fas fa-chevron-down"></i>
      </div>
      {!isClosed && (
        <ul className="dropdown-compo-list">
          {outputData.map((item, index) => (
            <li
              className="dropdown-compo-item"
              key={index}
              onClick={() => setSelected(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
