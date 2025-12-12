import { Link } from "react-router-dom";
import AboutMe from "./AboutMe.jsx";
import meetupImg from "../../assets/handhero.jpg";
import FindEventSection from "./FindEventSection.jsx";
import NewEventsSection from "./NewEventsSection.jsx";
import Footer from "./Footer.jsx";
export default function EventsIntroSection() {
  return (
    <>
      <section className="hero" id="overview-section">
        <h2>
          <strong>Busca, Publica, Explora, sin limites.</strong>
        </h2>
        <FindEventSection />
      </section>
      <section>
        <NewEventsSection />
      </section>
      <section id="aboutme">
        <AboutMe />
      </section>
      <section>
        <Footer />
      </section>
    </>
  );
}
