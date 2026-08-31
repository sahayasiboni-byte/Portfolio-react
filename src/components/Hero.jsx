import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaDownload, FaEnvelope } from "react-icons/fa";

import resume from "../assets/SahayaSiboni_Resume.pdf";
import heroVideo from "../assets/back.mp4";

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

      {/* =====================================
              VIDEO BACKGROUND
      ===================================== */}

      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>


      {/* =====================================
                  VIDEO OVERLAY
      ===================================== */}

      <div className="hero-overlay"></div>


      {/* =====================================
                  HERO CONTENT
      ===================================== */}

      <div className="container hero-container">

        <div className="row align-items-center hero-section">

          {/* =====================================
                    LEFT CONTENT
          ===================================== */}

          <motion.div
            className="col-lg-7 hero-content"
            initial={{
              opacity: 0,
              x: -80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
          >

            {/* SUBTITLE */}

            <motion.h5
              className="hero-subtitle"
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 0.7,
              }}
            >
              👋 Hello, I'm
            </motion.h5>


            {/* NAME */}

            <motion.h1
              className="hero-title"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.35,
                duration: 0.8,
              }}
            >
              Sahaya Siboni
            </motion.h1>


            {/* ROLE */}

            <motion.h2
              className="hero-role"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.5,
                duration: 0.8,
              }}
            >
              I'm a{" "}

              <TypeAnimation
                sequence={[
                  "Web Developer",
                  2000,

                  "UI/UX Designer",
                  2000,

                  "Machine Learning Engineering",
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
            </motion.h2>


            {/* DESCRIPTION */}

            <motion.p
              className="hero-description"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.65,
                duration: 0.8,
              }}
            >
              Passionate about designing and developing responsive,
              user-friendly, and modern web applications using React,
              Django, Python, Bootstrap, MySQL, and Figma.
            </motion.p>


            {/* =====================================
                        BUTTONS
            ===================================== */}

            <motion.div
              className="hero-buttons"
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.8,
                duration: 0.8,
              }}
            >

              {/* DOWNLOAD CV */}

              <motion.button
                className="hero-btn-primary"
                onClick={downloadCV}
                whileHover={{
                  y: -5,
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.97,
                }}
              >
                <FaDownload />
                <span>Download CV</span>
              </motion.button>


              {/* CONTACT */}

              <motion.a
                href="#contact"
                className="hero-btn-outline"
                whileHover={{
                  y: -5,
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.97,
                }}
              >
                <FaEnvelope />
                <span>Contact Me</span>
              </motion.a>

            </motion.div>

          </motion.div>


          {/* =====================================
                    RIGHT SIDE
          ===================================== */}

          <div className="col-lg-5 hero-space"></div>

        </div>

      </div>


      {/* =====================================
                    SCROLL INDICATOR
      ===================================== */}

      <motion.div
        className="scroll-indicator"
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span></span>
        <p>Scroll Down</p>
      </motion.div>


      {/* =====================================
                    BOTTOM FADE
      ===================================== */}

      <div className="hero-bottom-fade"></div>

    </section>
  );
}

export default Hero;