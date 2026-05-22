import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../images/techtink_website_logo_dark (1).png";
import globe from "../images/globe.png";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="first">

      {/* NAV */}
      <div className="nav">
        
        {/* LOGO */}
        <div className="img">
          <img src={logo} alt="logo" />
        </div>

        {/* HAMBURGER */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        {/* MENU */}
        <div className="nav-group">
          <ul className={menuOpen ? "active" : ""}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/work">Our Work</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

      </div>

      {/* HERO CONTENT */}
      <div className="left-right">
        <div className="left">
          <h1 className="heading">
            We Don't <span className="think">Think </span>Like Others
          </h1>
        </div>

        <div className="right">
          <img className="imge" src={globe} alt="globe" />
        </div>
      </div>

      <p className="center">
        We’re an experienced team of Digital Strategists, UI/UX designers,
        Mobile App Developers <br />
        and Web Developers based in Abuja, Nigeria. We create strong brand identity,
        develop award-winning websites and mobile apps.
      </p>

    </div>
  );
};

export default Hero;