import React from "react";
import "../Styles/Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section footer-logo">
          <h2 className="footer-brand">CloudNCare</h2>
          {/* <p className="footer-subtext">Spine and posture</p> */}
          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaPinterestP /></a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li> 
            <li><a href="#">About Us</a></li>
            <li><a href="#">Care Services</a></li>
            <li><a href="#">Connect</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Our Services</h3>
          <ul>
            {/* <li><a href="#">Physiotherapy</a></li> */}
            {/* <li><a href="#">Chiropractic</a></li>
            <li><a href="#">Osteopathy</a></li>
            <li><a href="#">Navel Displacement</a></li>
            <li><a href="#">Cupping Therapy</a></li>
            <li><a href="#">Posture Correction</a></li> */}
          </ul>
        </div>

  
        <div className="footer-section">
          <p>Gurugram, Haryana</p>
          <a className="text-decoration-none" href="#">View Directions</a>
          <p>+91 0000000000</p>
          <p>CloudNcare@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025 by CloudNcare. - All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
