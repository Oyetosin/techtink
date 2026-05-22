import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import data from "../data/Data";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === data.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // POSITIONING LOGIC
  const getPosition = (index) => {
    if (index === currentIndex) return "active";
    if (index === (currentIndex - 1 + data.length) % data.length) return "prev";
    if (index === (currentIndex + 1) % data.length) return "next";
    return "hidden";
  };

  return (
    <div className="second">
      {/* HEADER */}
      <h2 className="head">Related Projects</h2>
      <p className="sub-head">
        We focus on user-friendliness, user experience and conversion.
      </p>

      
      {/* SLIDER */}
      <div className="pictures">
        {data.map((project, index) => (
          <div key={index} className={`slide ${getPosition(index)}`}>
            <img src={project.image} alt={project.title} />
            

            <div className="words">
              <h2 className="category">
                CONTENT MANAGEMENT SYSTEM, WEB DESIGN, WEB DEVELOPMENT
              </h2>
              <h2 className="project-title">{project.title}</h2>
              <div className="project">
                <Link to="/work">Project Details →</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PROGRESS SECTION */}
      <div className="progress-container">
        <span className="progress-text">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(data.length).padStart(2, "0")}
        </span>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${((currentIndex + 1) / data.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Projects;
