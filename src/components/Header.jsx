import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import "./Header.css";
import lawLogo from "../assets/Images/lawLogo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Change header background on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`top-header ${scrolled ? "scrolled" : ""}`}>
      <Container fluid className="header-container">
        <div className="header-top">
          <div className="logo">
            <img src={lawLogo} alt="NAL Logo" />
          </div>

          {/* MOBILE HAMBURGER using Font Awesome */}
          <button
            className="navbar-toggler"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <i className="fa fa-bars fa-lg text-warning"></i>
          </button>
        </div>

        {/* CONTACT INFO */}
        <div className={`contact-info ${menuOpen ? "show" : ""}`}>
          <div className="contact-item">
            <i className="fa fa-phone text-primary fs-5"></i>
            <a
              href="tel:+919656000005"
              className="fw-bold text-decoration-none "
            >
              +91 - 9656000005
            </a>
          </div>
          <div className="contact-item">
            <i className="fa fa-envelope text-danger fs-5"></i>
            <a
              href="mailto:admissionenquiry@nehrucolleges.com"
              className="fw-bold text-decoration-none "
            >
              admissionenquiry@nehrucolleges.com
            </a>
          </div>
          {/* <div className="contact-item">
            <i className="fa-brands fa-whatsapp text-success fs-5"></i>
            <a
              href="https://wa.me/918592884777"
              target="_blank"
              rel="noopener noreferrer"
              className="fw-bold text-decoration-none "
            >
              Chat On WhatsApp
            </a>
          </div> */}
        </div>
      </Container>
    </header>
  );
}

export default Header;
