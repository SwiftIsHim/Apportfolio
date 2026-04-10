import React from "react";
import "./About.css";

function About() {
  return (
    <div className="container">
      <div className="about">
        <h2 style={{ color: "yellow" }}>
          I'm a self taught developer skilled in Javascript,React and
          technologies like Express aand Mysql. I enjoy building apps that make
          life easier
        </h2>
        <ul style={{ color: "yellow", fontSize: "18px" }}>
          <li>Frontend: React,Javascript, HTML, Css</li>
          <li>Backend: Node.js, Express.js </li>
          <li>Tools: Git, APIs, Authentication</li>
        </ul>
      </div>
    </div>
  );
}
export default About;
