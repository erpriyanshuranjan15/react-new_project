import React from "react";
import "./Testimonial.css";

import Albert from "../../assets/Albert_Flores.png";
import Arlene from "../../assets/Arlene_McCoy.png";
import Cody from "../../assets/Cody_Fisher.png";
import Darrell from "../../assets/Darrell.png";
import Ester from "../../assets/Ester.png";
import Jerome from "../../assets/Jerome_Bell.png";

const testimonials = [
  {
    img: Jerome,
    name: "Jerome Bell",
    text:
      "Their crew showed outstanding professionalism and quick responses. I highly recommend them to any company looking to improve their online presence.",
  },
  {
    img: Darrell,
    name: "Darrell Steward",
    text:
      "They exhibited remarkable professionalism and were very responsive. I strongly recommend them for any business wanting to enhance their digital strategy.",
  },
  {
    img: Arlene,
    name: "Arlene McCoy",
    text:
      "The team showed remarkable professionalism and quick responses. I strongly endorse them for any company seeking to enhance their online visibility.",
  },
  {
    img: Albert,
    name: "Albert Flores",
    text:
      "Their staff demonstrated impressive professionalism and rapid reactions. I wholeheartedly recommend them to any organization looking to boost their online presence.",
  },
  {
    img: Cody,
    name: "Cody Fisher",
    text:
      "The crew exhibited outstanding professionalism and fast responses. I highly recommend them to any business wanting to improve their online image.",
  },
  {
    img: Ester,
    name: "Ester Howard",
    text:
      "Excellent experience working with the team. Very responsive and professional throughout the process.",
  },
];

const Testimonial = () => {
  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">WHAT OUR COMMUNITY IS SAYING</h2>
      <p className="testimonial-subtitle">
        Join thousands of young explorers in Dubai who've found their next
        favourite class, event, or experience on Hobbe Mee.
      </p>

      <div className="testimonial-grid">
        {testimonials.map((t, i) => (
          <div className="testimonial-card" key={i}>
            <div className="card-top">
              <img src={t.img} alt={t.name} />
              <div className="card-info">
                <h4>{t.name}</h4>
                <span className="stars">★ 5.0</span>
              </div>
            </div>

            <p className="card-text">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
