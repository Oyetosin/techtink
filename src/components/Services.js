import React from "react";
import { Link } from "react-router-dom";
import servicesData from "../data/ServicesData";

const Services = () => {
  return (
    <div className="third">
      {servicesData.map((service, index) => (
        <div className="one" key={index}>
          <img src={service.image} alt={service.title} />

          <h3>{service.title}</h3>

          <ul className="service-list">
            {service.links.map((link, i) => (
              <li key={i}>
                <Link to={link.path} className="service-link">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Services;