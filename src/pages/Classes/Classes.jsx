import React, { useRef } from "react";
import "./Classes.css";
import special from "../../assets/special-card.png";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Classes = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 700,
    cssEase: "ease-in-out",
    arrows: false,              // ❌ disable default arrows
    swipeToSlide: true,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <section className="classes">
      {/* HEADER */}
      <div className="classes-heading">
        <h2>RECOMMENDED CLASSES</h2>

        <div className="header-right">
          <span className="explore">EXPLORE MORE</span>

          <div className="nav-buttons">
            <button onClick={() => sliderRef.current.slickPrev()}>
              &#8249;
            </button>
            <button onClick={() => sliderRef.current.slickNext()}>
              &#8250;
            </button>
          </div>
        </div>
      </div>

      {/* SLIDER */}
      <div className="classes-slider">
        <Slider ref={sliderRef} {...settings}>
          {[...Array(10)].map((_, i) => (
            <div key={i} className="class-card">
              <img src={special} alt="class" />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Classes;
