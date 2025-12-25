import React from "react";
import "./Categories.css";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import kid from "../../assets/kid.png";
import family from "../../assets/familly.png";
import couple from "../../assets/couple.png";
import online from "../../assets/online_class.png";

const Categories = () => {
  const settings = {
    dots: false, // remove white line issue
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    speed: 800,
    autoplaySpeed: 2500,
    cssEase: "ease-in-out",
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <>
      <div className="heading123">
        <span className="head1">FIND WHAT</span>
        <button>Classes</button>
        <button>Experience</button>
        <span className="head2">FITS YOU</span>
      </div>

      <div className="CATEGORIES">
        <Slider {...settings}>
          <div><img src={kid} alt="Kid" /></div>
          <div><img src={family} alt="Family" /></div>
          <div><img src={couple} alt="Couple" /></div>
          <div><img src={online} alt="Online" /></div>
          <div><img src={kid} alt="Kid" /></div>
          <div><img src={family} alt="Family" /></div>
          <div><img src={couple} alt="Couple" /></div>
          <div><img src={online} alt="Online" /></div>
        </Slider>
      </div>
    </>
  );
};

export default Categories;
