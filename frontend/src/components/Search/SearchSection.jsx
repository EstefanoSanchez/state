import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import SearchBar from "./SearchBar";
import SearchResults from "./SearchResults";
import SearchRRender from "./SearchRRender";
import Header from "../Header";
import Modal from "../UI/Modal";
import Publicity from "./Publicity";
import MobileModal from "../UI/MobileModal";

// Función para hacer scroll a una sección (se utiliza en el header)
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

export default function SearchSection() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [showPublicity, setShowPublicity] = useState(false);

  // Estado para almacenar la lista de eventos obtenidos desde SearchResults
  const [events, setEvents] = useState([]);
  // Estado para el evento seleccionado (para mostrar en el modal)
  const [selectedEvent, setSelectedEvent] = useState(null);

  const toggleMenu = () => {
    setIsOpen((open) => !open);
  };

  // Obtener parámetros de la URL
  const searchParams = new URLSearchParams(location.search);
  const id = searchParams.get("id");

  // Cuando cambien "id" o la lista de eventos, se actualiza el evento seleccionado
  useEffect(() => {
    if (id && events.length > 0) {
      console.log("Looking for event with ID:", id);
      console.log("Available events:", events);
      const found = events.find((event) => String(event.id) === String(id));
      console.log("Found event:", found);
      setSelectedEvent(found || null);
    }
  }, [id, events]);

  // Tiempo en milisegundos para que el modal de publicidad se muestre nuevamente
  const timeToShowPublicityAgain = 1000 * 6000 * 1; // Ajusta este valor según lo necesites

  // Función para cerrar el modal: elimina el parámetro "id" de la URL
  const closeModal = () => {
    const newParams = new URLSearchParams(location.search);
    newParams.delete("id");
    if (newParams.has("search") && !newParams.get("search")) {
      newParams.delete("search");
    }
    const newUrl = `${window.location.pathname}?${newParams.toString()}`;
    navigate(newUrl, { replace: true });
  };

  // Mostrar el modal de publicidad según el tiempo transcurrido
  useEffect(() => {
    const lastShownTime = localStorage.getItem("lastPublicityTime");
    const currentTime = new Date().getTime();
    if (
      !lastShownTime ||
      currentTime - lastShownTime >= timeToShowPublicityAgain
    ) {
      setShowPublicity(true);
      localStorage.setItem("lastPublicityTime", currentTime);
    }
  }, []);

  // Usamos useCallback para que la función que pasamos a SearchResults sea estable
  const handleResults = useCallback((data) => {
    setEvents((prevEvents) => {
      // Actualiza solo si los datos han cambiado
      if (
        prevEvents.length === data.length &&
        prevEvents.every((event, i) => event.id === data[i]?.id)
      ) {
        return prevEvents;
      }
      return data;
    });
  }, []);

  return (
    <>
      <div className="search-page">
        <Header headerClass="landing-header">
          <div className={`header-items ${isOpen ? "is-open" : ""}`}>
            <a
              onClick={() => scrollToSection("aboutme")}
              className="header-monica"
            >
              Acerca de mí
            </a>
            <a
              href="https://wa.me/593962791904?text=Hola,%20quisiera%20publicar%20mi%20propiedad!"
              className="header-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Publicar
            </a>
          </div>
          <div onClick={toggleMenu}>
            <i
              className={`fa fa-bars buttonMenu ${isOpen ? "is-open" : ""}`}
              aria-hidden="true"
            ></i>
            {isOpen && (
              <MobileModal className="mobile-menu">
                <a
                  onClick={() => scrollToSection("aboutme")}
                  className="header-monica"
                >
                  Acerca de mí
                </a>
                <a
                  href="https://wa.me/593962791904?text=Hola,%20quisiera%20publicar%20mi%20propiedad!"
                  className="header-button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Publicar
                </a>
              </MobileModal>
            )}
          </div>
        </Header>
        <SearchBar />
        <section className="search-section">
          {/* Se muestran los resultados de búsqueda y se pasa handleResults para actualizar la lista de eventos */}
          <SearchResults onResults={handleResults} />
          {showPublicity && (
            <Modal onClose={() => setShowPublicity(false)}>
              <Publicity />
            </Modal>
          )}
        </section>
      </div>

      {/* Se renderiza el modal solo si hay un "id" en la URL y se encontró el evento correspondiente */}
      {id && selectedEvent && (
        <Modal onClose={closeModal}>
          <SearchRRender event={selectedEvent} eventId={id} />
        </Modal>
      )}
    </>
  );
}
