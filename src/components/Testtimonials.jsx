import React from "react";
import "./Testimonial.css";

function Testimonials() {
  const testimonials = [
    {
      name: "John Doe",
      job: "Project manager • Fintech Corp",
      test: "Working with you was seamless. Delivery was fast, clean and exceeded expectations.",
    },
    {
      name: "Sarah Ahmed",
      job: "Startup Founder • PaySlack Partner",
      test: "Highly professional developer. Communication and execution were top-notch.",
    },
    {
      name: "Michael Lee",
      job: "CTO • Web3 Startup",
      test: "Strong technical knowledge and very reliable. Would definitely work together again.",
    },
    {
      name: "Aisha Bello",
      job: "UX Designer • DesignMint",
      test: "Clean code, great collaboration, and a strong understanding of product needs.",
    },
    {
      name: "Daniel Okafor",
      job: "CEO • TechNova Africa",
      test: "Your attention to detail and problem-solving skills helped us scale our platform efficiently.",
    },
    {
      name: "Samuel Johnson",
      job: "Software Engineer • Cloud Systems",
      test: "Very dependable and technically solid. Always delivered on time with quality.",
    },
  ];

  return (
    <section className="testimonials">
      <h2>Testimonials</h2>
      <div className="testimonial-grid">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <p className="message">"{t.test}"</p>
            <h4>{t.name}</h4>
            <span>{t.job}</span>
          </div>
        ))}
      </div>
    </section>
    // <section className="testimonials">
    //   <h2>Testimonials</h2>

    //   <div className="testimonial-grid">
    //     {testimonials.map((testimonial, index) => (
    //       <div key={index} className="testimonial-card">
    //         <p className="message">"{testimonial.test}"</p>
    //         <h4>{testimonial.name}</h4>
    //         <span>
    //           {testimonial.title} . {testimonial.company}
    //         </span>
    //       </div>
    //     ))}
    //   </div>
    // </section>
  );
}
export default Testimonials;
