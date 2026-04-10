import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <div className="footer">
      <p>&copy; {new Date().getFullYear()} Swift ,All rights reserved</p>
    </div>
  );
}

export default Footer;
