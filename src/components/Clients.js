import React, { useState, useEffect } from "react";

import consumerLogo from "../images/consumer-logo.png";
import hojLogo from "../images/hoj_logo_dark_main.png";
import smedanLogo from "../images/smedan_logo.jpg";
import ideasLogo from "../images/ideas-logo1.jpg";
import awaLogo from "../images/awa-logo-1.jpg";
import credoLogo from "../images/credo_logo_dark.png";
import dedaLogo from "../images/Deda-Logo.jpg";
import ecowaysLogo from "../images/ecoways-logo-main.png";
import ftaLogo from "../images/fta.png";
import iloLogo from "../images/ILO_techtink_client.jpg";
import ribLogo from "../images/logo_rib-1.jpg";
import teenLogo from "../images/logo-teen.jpg";
import sclebLogo from "../images/scleb.logo.png";
import nextierLogo from "../images/Nextier-logo.png";
import outboxLogo from "../images/outbox-dark1.png"; 
import peterhoffLogo from "../images/peterhoff_logo1-1.png"; 
import safiLogo from "../images/safi-logo-1.jpg";
import subpeaceLogo from "../images/subpeace.logo.png";
import thtChurchLogo from "../images/tht-church-logo.png";

const clientLogos = [
  consumerLogo, hojLogo, smedanLogo, ideasLogo, awaLogo, credoLogo, dedaLogo,
  ecowaysLogo, ftaLogo, iloLogo, ribLogo, teenLogo, sclebLogo, nextierLogo,
  outboxLogo, peterhoffLogo, safiLogo, subpeaceLogo, thtChurchLogo
];

const Clients = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % clientLogos.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + clientLogos.length) % clientLogos.length);
  };

  // Auto‑advance every 3 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  // Show 4 logos starting from current index
  const visibleLogos = clientLogos.slice(current, current + 4);

  return (
    <div className="fourth">
      <h3>Our Trusted Clients</h3>
      <p>
        We work with small, medium and large enterprises. Many well-known <br />
        brands use our services and we help those unknown to become well- <br />
        known.
      </p>

      <div className="client-slider">
        <button className="arrow left" onClick={prevSlide}>
          &#10094;
        </button>

        <div className="client-slide">
          {visibleLogos.map((logo, index) => (
            <img key={index} src={logo} alt="Client logo" />
          ))}
        </div>

        <button className="arrow right" onClick={nextSlide}>
          &#10095;
        </button>
      </div>

      <div className="dots">
        {clientLogos.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Clients;
