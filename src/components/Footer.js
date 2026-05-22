import React from "react";

import instagramIcon from "../images/instagram.png";
import facebookIcon from "../images/facebook.png";
import linkedinIcon from "../images/linkedin.png";

const Footer = () => {
  return (
    <div className="footer">
      
      <div className="left">
        <h1>Let's talk about your business.</h1>
      </div>

      <div className="right">
        <h3>Contact us</h3>

        <p className="address">
          Suite 50, Swift Plaza, <br />
          Aguwan Anaekwe Street, <br />
          Wuye, Abuja
        </p>

        <p className="contact">
          info@techtink.com <br />
          (+234) 811 117 3115 <br />
          (+234) 806 360 0092
        </p>

        <h4>We are Social!</h4>

        <ul className="social-icons">
          <li>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={instagramIcon} alt="Instagram" />
            </a>
          </li>

          <li>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={facebookIcon} alt="Facebook" />
            </a>
          </li>

          <li>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={linkedinIcon} alt="LinkedIn" />
            </a>
          </li>
        </ul>

        <p className="copyright">
          © 2023 Techtink Technologies. All Rights Reserved.
        </p>
      </div>

    </div>
  );
};

export default Footer;