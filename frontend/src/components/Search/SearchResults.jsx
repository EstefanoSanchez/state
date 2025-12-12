import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import SearchItem from "./SearchItem";
import LoadingIndicator from "../UI/LoadingIndicator";
import ErrorBlock from "../UI/ErrorBlock";

export default function SearchResults({ onResults }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams(); // Obtener el 'id' de la URL
  const searchParams = new URLSearchParams(location.search);

  const search = searchParams.get("search");
  const propiedad = searchParams.get("propiedad");
  const cuartos = searchParams.get("cuartos");

  const {
    data = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["events", { search, propiedad, cuartos }],
    queryFn: async ({ queryKey }) => {
      const [_key, { search, propiedad, cuartos }] = queryKey;
      //online : https://state-proxy.onrender.com/proxy/search
      //ofline : http://localhost:3000/proxy/search
      const url = new URL("http://localhost:3000/proxy/search");

      if (search) url.searchParams.append("search", search);
      if (propiedad) url.searchParams.append("propiedad", propiedad);
      if (cuartos) url.searchParams.append("cuartos", cuartos);

      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        throw new Error("Error al buscar propiedades");
      }
      return (await response.json()).events;
    },
    enabled: true,
  });

  // Enviar la data obtenida al componente padre (esta función ya no se dispara en cada render si handleResults es estable)
  useEffect(() => {
    if (Array.isArray(data)) {
      onResults(data);
    }
  }, [data, onResults]);

  const openModal = (event) => {
    navigate(`/search?search=${search}&propiedad=${propiedad}&id=${event.id}`);
  };

  if (isLoading) return <LoadingIndicator />;
  if (isError)
    return (
      <ErrorBlock
        title="Error"
        message={error?.message || "Error al cargar resultados"}
      />
    );

  const renderContent = () => {
    if (!search) {
      return <h1>Ingresa un parámetro para iniciar una nueva búsqueda</h1>;
    } else if (data.length === 0) {
      return (
        <div>
          <h1>No se encontraron coincidencias</h1>
          <h1>Ingresa un parámetro para iniciar una nueva búsqueda</h1>
        </div>
      );
    } else {
      return (
        <div>
          <h3>Mostrando resultados para "{search}"</h3>
          <ul className="search-list">
            {data.map((event) => (
              <li key={event.id} onClick={() => openModal(event)}>
                <SearchItem event={event} />
              </li>
            ))}
          </ul>
        </div>
      );
    }
  };

  return <>{renderContent()}</>;
}
