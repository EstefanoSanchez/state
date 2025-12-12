import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DropdownBar from "../DropdownBar";

export default function SearchBar() {
  const [initialFilter, openFilter] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    cuartos: "",
    tipo: "",
    baños: "",
    precio: "",
  });
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    const { search, cuartos, tipo } = filters;

    // Construir la URL de manera dinámica solo con los parámetros que tengan valor
    let url = "/search?";
    const params = [];

    if (search) {
      params.push(`search=${search}`);
    }
    if (tipo) {
      params.push(`propiedad=${tipo}`);
    }
    if (cuartos) {
      params.push(`cuartos=${cuartos}`);
    }

    // Si hay parámetros, los unimos con '&' y agregamos a la URL
    if (params.length > 0) {
      url += params.join("&");
      navigate(url);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prevFilters) => ({ ...prevFilters, [field]: value }));
  };

  const handleFilters = () => openFilter((prev) => !prev);

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      {initialFilter ? (
        <div className="filters">
          <DropdownBar
            outputData={["Comprar", "Alquilar"]}
            starter={"Comprar"}
            onChange={(value) => handleFilterChange("operación", value)}
          />
          <DropdownBar
            outputData={["Casa", "Departamento", "Terreno"]}
            starter={"Tipo"}
            onChange={(value) => handleFilterChange("tipo", value)}
          />
          <DropdownBar
            outputData={["1", "2", "3", "4", "5 o más"]}
            starter={"Cuartos"}
            onChange={(value) => handleFilterChange("cuartos", value)}
          />
          <button
            className="button-toggle"
            type="button"
            onClick={handleFilters}
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
          </button>
        </div>
      ) : (
        <div className="search-input-button">
          <input
            type="search"
            placeholder="Ingresa una ubicación, ciudad, código postal, etc..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
          <button className="search-bar_search_button" type="submit">
            <i className="fa fa-search fa-lg" aria-hidden="true"></i>
          </button>
        </div>
      )}
    </form>
  );
}
