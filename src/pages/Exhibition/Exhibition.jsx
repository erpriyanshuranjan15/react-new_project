import React, { useRef } from "react";
import "./Exhibition.css";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import experience from "../../assets/experience.png";
import video from "../../assets/video.mp4";
import right_arrow from "../../assets/right-arrow.png";

const Exhibition = () => {
  const sliderRef = useRef(null);

  const settings = {
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 4000,
    autoplaySpeed: 4000,
    cssEase: "linear",
    pauseOnHover: true,
    arrows: false
  };

  return (
    <>
      {/* SLIDER SECTION */}
      <div className="main-box-of-page">
        <div className="top-layer">
          <div className="heading233">RECOMMENDED EXPERIENCE</div>

          <div className="right-controls">
            <span className="explore-text">EXPLORE MORE</span>

            <button
              className="nav-btn"
              onClick={() => sliderRef.current.slickPrev()}
            >
              ‹
            </button>

            <button
              className="nav-btn"
              onClick={() => sliderRef.current.slickNext()}
            >
              ›
            </button>
          </div>
        </div>

        <div className="exh-card">
          <Slider ref={sliderRef} {...settings}>
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div key={i}>
                <img src={experience} alt="" height="250" width="250" />
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* VIDEO HERO SECTION */}
      <div className="hero-frame">
  <video autoPlay loop muted playsInline className="hero-video">
    <source src={video} type="video/mp4" />
  </video>

  <div className="hero-overlay"></div>

  <div className="hero-content">
    <h1>
      SKIP THE USUAL GIFTS—<br />
      GIVE YOUR LOVED ONES MEMORIES.
    </h1>

    <p>
      With a HobbeeMe Gift Voucher, you can choose from exciting
      classes, events, and experiences they’ll truly enjoy.
    </p>

    <div className="hero-btn">
      <span>GET GIFT VOUCHER</span>
      <div className="hero-arrow">
        <img src={right_arrow} alt="arrow" />
      </div>
    </div>
  </div>
</div>

    </>
  );
};

export default Exhibition;
