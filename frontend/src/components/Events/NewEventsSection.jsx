import { useQuery } from "@tanstack/react-query";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import LoadingIndicator from "../UI/LoadingIndicator.jsx";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import EventItem from "./EventItem.jsx";
import { fetchRecentProperties } from "../../util/http.js";

export default function NewEventsSection() {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: true,
    slidesToShow: 4,
    slidesToScroll: 3,
    initialSlide: 0,
    swipe: false,
    responsive: [
      {
        breakpoint: 1254,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 947,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
          arrows: false,
          swipe: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          swipe: true,
        },
      },
    ],
  };
  const { data, isPending, isError } = useQuery({
    queryKey: ["recent-properties"],
    queryFn: fetchRecentProperties,
    staleTime: 10000, // No vuelve a buscar hasta pasados 10s
    retry: 2, // Reintenta la petición hasta 2 veces en caso de fallo
  });

  let content;
  const openInNewTab = (url) => {
    const newWindow = window.open(url, "_blank", "noopener,noreferrer");
    if (newWindow) newWindow.opener = null;
  };
  if (isPending) {
    content = <LoadingIndicator />;
  }

  if (isError) {
    content = <ErrorBlock title={"No se encontraron resultados"} />;
  }

  if (data) {
    content = (
      <ul className="landing-slider-container">
        <Slider {...settings}>
          {data.map((event) => (
            <li
              onClick={() => openInNewTab(`/search?search=&id=${event.id}`)}
              key={event.id}
              style={{ width: 100 }}
            >
              <EventItem event={event} />
            </li>
          ))}
        </Slider>
      </ul>
    );
  }

  return (
    <>
      <section className="carousel-section" id="new-events-section">
        <div className="header-newEventsSection">
          <h2>Propiedades Destacadas</h2>
          <p>Recientemente agregadas a la lista</p>
        </div>

        <header></header>
        {content}
      </section>
    </>
  );
}
