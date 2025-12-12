import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Modal2 from "../UI/Modal2";

export default function SearchImageSlider({ event }) {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 2,
    slidesToScroll: 2,
    initialSlide: 1,
    adaptiveHeight: true,
    centerMode: true,
    swipe: false,
    responsive: [
      { breakpoint: 1254, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      {
        breakpoint: 947,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: true },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1, arrows: true },
      },
    ],
  };

  return (
    <div>
      <Slider {...settings}>
        {event.image.map((img, index) => (
          <div
            className="search__image__slider"
            key={index}
            onClick={() => {
              setCurrentIndex(index);
              setOpen(true);
            }}
            style={{ cursor: "pointer" }}
          >
            <img src={img} alt={`Image ${index}`} />
          </div>
        ))}
      </Slider>

      {/* Se abre el modal con el image previewer en top-layer, necesario crear otro modal para superponerse sobre el Modal1*/}
      <Modal2
        open={open}
        onClose={() => setOpen(false)}
        currentIndex={currentIndex}
        slides={event.image}
      />
    </div>
  );
}
