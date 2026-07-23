import React from "react";
import "../styles/footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer id="footer">

      <div className="container">

        <div className="row">

          {/* Left */}

          <div className="col-lg-4 mb-4">

            <h2 className="footer-logo">
              Sahaya Siboni
            </h2>

            <p>
              Full Stack Developer passionate about building modern,
              responsive web applications with React.js, Django,
              Python, and UI/UX Design.
            </p>

          </div>

          {/* Quick Links */}

          <div className="col-lg-4 mb-4">

            <h4>Quick Links</h4>

            <ul className="footer-links">

              <li><a href="#home">Home</a></li>

              <li><a href="#about">About</a></li>

              <li><a href="#skills">Skills</a></li>

              <li><a href="#qualification">Qualification</a></li>

              <li><a href="#projects">Projects</a></li>

              <li><a href="#hobbies">Hobbies</a></li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-lg-4 mb-4">

            <h4>Contact</h4>

            <p>
              <FaEnvelope className="footer-icon" />
              cseshayasiboni225@gmail.com
            </p>

            <p>
              <FaPhoneAlt className="footer-icon" />
              +91 8438562549
            </p>

            <p>
              <FaMapMarkerAlt className="footer-icon" />
              Tamil Nadu, India
            </p>

            <div className="social-icons">

              <a
                href="https://github.com/sahayasiboni-byte"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/sahaya-siboni-s-31108a25a"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

            </div>

          </div>

        </div>

        <hr />

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Sahaya Siboni.
            All Rights Reserved.
          </p>

          <button
            className="top-btn"
            onClick={scrollTop}
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;