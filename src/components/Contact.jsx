import React from "react";
import "./Contact.css";
function Contact() {
  return (
    <div id="Contact" className="contact">
      <h2>Contact me</h2>
      <form>
        <input type="text" placeholder="Your Name" />
        <input type="text" placeholder="Email Address" />
        <textarea
          name="Your Message"
          id=""
          placeholder="Your Message"
        ></textarea>
        <button>Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
