import React from "react";
import "./Home.css";
import heroImage from "../assets/hero.png";

function Home() {
  return (
    <div className="home">
      <img src={heroImage} alt="Hero" />
      <h2>
        Welcome to My <span>Portfolio</span>
      </h2>
      <p>
        I'm Emmanuel, a full-stack web developer dedicated to building modern,
        responsive, and user-centric digital solutions that drive real impact
      </p>
      <div className="home-buttons">
        <button
          className="btn"
          onClick={() =>
            document
              .getElementById("project")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          Explore My Work
        </button>
        <button
          className="btn btn-outline"
          onClick={() =>
            document
              .getElementById("Contact")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          Get In Touch
        </button>
      </div>
    </div>
  );
}

export default Home;
