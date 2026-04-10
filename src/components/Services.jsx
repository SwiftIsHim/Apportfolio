import React from "react";
import "./Services.css";

export default function Services() {
  const services = [
    "Web Development",
    "FrontEnd React Development",
    "Next.js full-stack development",
    "CyberSecurity Testing",
    "API & Database Setup",
    "UI/ UX",
  ];

  return (
    <section className="services-section">
      <h2>Services</h2>
      <div className="services-grid">
        {services.map((item, index) => {
          return (
            <div key={index} className="service-card">
              {item}
            </div>
          );
        })}
      </div>
    </section>
  );
}
