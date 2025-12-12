import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import Header from "../Header.jsx";
import EventsIntroSection from "./EventsIntroSection.jsx";
import MobileModal from "../UI/MobileModal.jsx";
import Footer from "./Footer.jsx";
export default function Events() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleMenu = () => {
    setIsOpen((open) => !open);
  };
  return (
    <section>
      <Outlet />
      <Header headerClass={"landing-header"}>
        <div className={`header-items ${isOpen ? "is-open" : ""}`}>
          {" "}
          <a
            onClick={() => scrollToSection("aboutme")}
            className={`header-monica  `}
          >
            Acerca de mi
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
          {" "}
          <i
            className={`fa fa-bars buttonMenu ${isOpen ? "is-open" : ""}`}
            aria-hidden="true"
          ></i>{" "}
          {isOpen ? (
            <MobileModal className="mobile-menu">
              {" "}
              <a
                onClick={() => scrollToSection("aboutme")}
                className={`header-monica  `}
              >
                Acerca de mi
              </a>
              <a
                href="https://wa.me/593962791904?text=Hola,%20quisiera%20publicar%20mi%20propiedad!"
                className="header-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Publicar
              </a>{" "}
            </MobileModal>
          ) : undefined}
        </div>
      </Header>

      <main className="landing-page">
        <EventsIntroSection />
      </main>
    </section>
  );
}
