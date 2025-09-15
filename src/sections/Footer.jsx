import React from "react";
import "../styles/footerSection.css";
import {
  AiFillFacebook,
  AiFillInstagram,
  AiFillTwitterSquare,
} from "react-icons/ai";

function Footer() {
  return (
    <div id="footer-section">
      <h1>FoodyDots</h1>
      <div className="social-media">
        <AiFillFacebook />
        <AiFillInstagram />
        <AiFillTwitterSquare />
      </div>
    </div>
  );
}

export default Footer;
