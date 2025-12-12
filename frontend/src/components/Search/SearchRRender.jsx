import { useState, useEffect } from "react";
import LoadingIndicator from "../UI/LoadingIndicator";
import Publicity from "./Publicity";
import SearchImageSlider from "./SearchImageSlider";

export default function SearchRRender({ event }) {
  const [activeContentIndex, setActiveContentIndex] = useState(0);
  const [showContent, setShowContent] = useState(false); // Controla el retraso en el renderizado

  // Usamos directamente el evento pasado por props
  const selectedEvent = event;

  function handleShare() {
    const url = window.location.href; // Obtiene la URL actual
    navigator.clipboard
      .writeText(url)
      .then(() => alert("¡Enlace copiado al portapapeles!"))
      .catch((err) => console.error("Error al copiar: ", err));
  }

  const property = selectedEvent ? (
    <div className="conte">
      <div className="property">
        <SearchImageSlider event={selectedEvent} />
      </div>
      <div className="conte__description">
        <div className="conte__description-left">
          <h2 className="conte__description-left__precio">
            {selectedEvent.precio}
          </h2>
          <h2 className="conte__description-left__ubi">
            {selectedEvent.title}
          </h2>
          <div>
            <p className="conte__description__default">Descripción:</p>
            <p className="conte__description__description">
              {selectedEvent.description}
            </p>
          </div>
          <div className="conte__description__botones">
            <a
              className="conte__description__contactar"
              href="https://wa.me/593962791904?text=Hola,%20quisiera%20publicar%20mi%20propiedad!"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contactar
            </a>
            <button
              className="conte__description__compartir"
              onClick={handleShare}
            >
              Compartir
            </button>
          </div>
        </div>
        <div className="conte__description-right">
          <div className="conte__description-right__secondary">
            <span>
              Cuartos
              <p>{selectedEvent.cuartos}</p>
            </span>
            <span>
              Baños
              <p>{selectedEvent.baños}</p>
            </span>
            <span>
              m2 Terreno
              <p>{selectedEvent.m_terreno}</p>
            </span>
            <span>
              m2 Construcción
              <p>{selectedEvent.m_construccion}</p>
            </span>
          </div>
          <div className="conte__description-amenities-container-pd">
            <div className="conte__description-amenities-container">
              <div className="conte__description-amenities">
                <span
                  className={
                    activeContentIndex === 0
                      ? "conte_description-amenities-active"
                      : ""
                  }
                  onClick={() => setActiveContentIndex(0)}
                >
                  Exteriores
                </span>
                <span
                  className={
                    activeContentIndex === 1
                      ? "conte_description-amenities-active"
                      : ""
                  }
                  onClick={() => setActiveContentIndex(1)}
                >
                  Interiores
                </span>
                <span
                  className={
                    activeContentIndex === 2
                      ? "conte_description-amenities-active"
                      : ""
                  }
                  onClick={() => setActiveContentIndex(2)}
                >
                  Amenidades
                </span>
                <span
                  className={
                    activeContentIndex === 3
                      ? "conte_description-amenities-active"
                      : ""
                  }
                  onClick={() => setActiveContentIndex(3)}
                >
                  Extras
                </span>
              </div>
              <div className="conte__description-amenities-list">
                {activeContentIndex === 0 &&
                  selectedEvent.exteriores?.map((e, index) => (
                    <li key={`${e}-${index}`}>{e}</li>
                  ))}
                {activeContentIndex === 1 &&
                  selectedEvent.interiores?.map((e, index) => (
                    <li key={`${e}-${index}`}>{e}</li>
                  ))}
                {activeContentIndex === 2 &&
                  selectedEvent.amenidades?.map((e, index) => (
                    <li key={`${e}-${index}`}>{e}</li>
                  ))}
                {activeContentIndex === 3 &&
                  selectedEvent.extras?.map((e, index) => (
                    <li key={`${e}-${index}`}>{e}</li>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <p>El evento con el ID proporcionado no fue encontrado.</p>
  );

  // Retraso en mostrar el contenido (para efectos de animación o carga)
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 700);
    return () => clearTimeout(timer);
  }, [event]);

  if (!showContent) {
    return <LoadingIndicator />;
  }

  return (
    <section className="search-component-render">
      {selectedEvent == null ? <Publicity /> : property}
    </section>
  );
}
