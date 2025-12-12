import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
export default function EventItem({ event }) {
  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <article className="event-item">
      {/*Codigo para otro componente que servira de ejemplo para crear el image slider para solo los componentes de busqueda
            <Slider>
        <div>
          <img src={`http://localhost:3000/${event.image}`} alt={event.title} />
        </div>
        <div>
          <img src={`http://localhost:3000/${event.image}`} alt={event.title} />
        </div>
        <div>
          <img src={`http://localhost:3000/${event.image}`} alt={event.title} />
        </div>
      </Slider>*/}

      <img src={`${event.image[0]}`} alt={event.title} />

      <div className="event-item-content">
        <div className="event-titles">
          <p className="precio">{event.precio}</p>
          <p className="event-accion">{event.accion}</p>
          <p className="event-estado">{event.estado}</p>
        </div>

        <div className="event-descriptions">
          <p>
            <strong>{event.cuartos}</strong> cuartos
          </p>
          <p className="vertical-divisor"></p>
          <p>
            <strong>{event.baños}</strong> baños
          </p>
          <p className="vertical-divisor"></p>
          <p>
            <strong>{event.m_construccion}</strong> m2
          </p>
        </div>
        <h2>{event.title}</h2>
        {/*<p className="event-item-location">{event.location}</p>*/}
      </div>
    </article>
  );
}
