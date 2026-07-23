import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaDownload, FaEnvelope } from "react-icons/fa";
import resume from "../assets/SahayaSiboni_Resume.pdf";
import hero from "../assets/bg_right.png";
import "../styles/hero.css";

const downloadCV = () => {
  const link = document.createElement("a");
  link.href = resume;
  link.download = "SahayaSiboni_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

function Hero() {
  return (
    <section id="home">
      <div className="container">
        <div className="row align-items-center hero-section">

          {/* Left Side */}
          <motion.div
            className="col-lg-6"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h5 className="hero-subtitle">
              👋 Hello, I'm
            </h5>

            <h1 className="hero-title">
              Sahaya Siboni
            </h1>

            <h2 className="hero-role">
              I'm a{" "}
              <TypeAnimation
                sequence={[
                  "Web Developer",
                  2000,
                  "UI/UX Designer",
                  2000,
                  "React Developer",
                  2000,
                  "Full Stack Developer",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
                wrapper="span"
                className="typing-text"
              />
            </h2>

            <p className="hero-description">
              Passionate about designing and developing responsive,
              user-friendly, and modern web applications using React,
              Django, Python, Bootstrap, MySQL, and Figma.
            </p>

            <div className="hero-buttons">

              <button
                className="btn hero-btn-primary"
                onClick={downloadCV}
              >
                <FaDownload /> Download CV
              </button>

              <a
                href="portfolio-react/src/components/Contact.jsx"
                className="btn hero-btn-outline"
              >
                <FaEnvelope /> Contact Me
              </a>

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            className="col-lg-6 text-center"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <motion.img
              src={hero}
              alt="Hero"
              className="hero-image"
              animate={{ y: [0, -18, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
              whileHover={{
                scale: 1.05,
                rotate: -2,
              }}
            />

          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;