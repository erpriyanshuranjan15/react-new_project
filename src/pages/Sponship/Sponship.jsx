import React from "react";
import "./Sponship.css";
import bee from "../../assets/Bee.gif";

const SponsorHero = () => {
  return (
    <section className="sponsor-wrapper">
      {/* LEFT CONTENT */}
      <div className="sponsor-left">
        <h1>
          START FOR FREE & <span className="highlight">GET PAID.</span>
        </h1>

        <p className="description">
          Whether You're A Yoga Teacher, Artist, Chef, DJ, Or Desert Explorer —
          HobbeeMe Is The Place To Showcase Your Passion To Dubai's Vibrant Crowd.
          From Pottery To Parkour, You Bring The Vibe — We Bring The Audience.
        </p>

        <div className="features">
          <span>✔ Zero listing fees</span>
          <span>✔ Earn with every booking</span>
          <span>✔ We help you get discovered</span>
        </div>

        <button className="cta-btn">
          LIST YOUR CLASS NOW
          <span className="arrow">↗</span>
        </button>
      </div>

      {/* RIGHT IMAGE */}
      <div className="sponsor-right">
        <img src={bee} alt="bee mascot" />
      </div>
    </section>
  );
};

export default SponsorHero;
