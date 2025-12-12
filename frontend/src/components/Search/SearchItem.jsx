import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function SearchItem({ event }) {
  function SampleNextArrow(props) {
    const { className, style, onClick } = props;

    // Función personalizada para detener la propagación del evento
    const handleClick = (e) => {
      e.stopPropagation(); // Detiene la propagación del clic
      onClick(); // Llama al onClick original de react-slick
    };

    return (
      <div
        className={className}
        style={{ ...style, display: "block" }} // Personaliza el estilo según tus necesidades
        onClick={handleClick}
      />
    );
  }

  // Configuración de react-slick
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />, // Usamos nuestra flecha personalizada
    prevArrow: <SampleNextArrow />, // También puedes hacer lo mismo con la flecha anterior
  };

  return (
    <article className="event-item">
      <div className="search-slider-container">
        <Slider {...settings}>
          {event.image.slice(0, 4).map((img, index) => (
            <div key={index}>
              <img src={`${img}`} alt={`Slide ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </Slider>
      </div>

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
