import React from "react";
import { motion } from "framer-motion";

import aboutVideo from "../assets/about.mp4";

import "../styles/about.css";

function About() {
  return (
    <section id="about">

      {/* ==============================
              VIDEO BACKGROUND
      ============================== */}

      <video
        className="about-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={aboutVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>


      {/* ==============================
                  OVERLAY
      ============================== */}

      <div className="about-overlay"></div>


      {/* ==============================
                  CONTENT
      ============================== */}

      <div className="container about-container">

        {/* ==============================
                    HEADING
        ============================== */}

        <motion.div
          className="text-center about-heading"
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          <h6>ABOUT ME</h6>

          <h2>Know Me Better</h2>

          <p>
            Passionate about creating modern websites and beautiful
            user experiences.
          </p>

        </motion.div>


        {/* ==============================
                  MAIN CONTENT
        ============================== */}

        <motion.div
          className="about-main"
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          <div className="about-content">

            {/* ==============================
                      NAME
            ============================== */}

            <motion.h2
              className="about-name"
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
              }}
            >
              Hi, I'm{" "}
              <span>Sahaya Siboni</span>
            </motion.h2>


            {/* ==============================
                      ROLE
            ============================== */}

            <motion.h5
              className="about-role"
              initial={{
                opacity: 0,
                x: -40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.1,
              }}
            >
              Full Stack Developer | UI/UX Designer
            </motion.h5>


            {/* ==============================
                    DESCRIPTION
            ============================== */}

            <motion.p
              className="about-text"
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
            >
              I am a passionate Full Stack Developer and UI/UX
              Designer who enjoys building responsive, user-friendly,
              and visually appealing web applications. I love
              transforming ideas into real-world digital solutions
              using modern technologies.
            </motion.p>


            <motion.p
              className="about-text"
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
            >
              I have experience with HTML, CSS, JavaScript, React,
              Python, Django, MySQL, Bootstrap, and Figma. I
              continuously improve my skills by learning new
              technologies and creating innovative projects.
            </motion.p>


            {/* ==============================
                  PERSONAL INFORMATION
            ============================== */}

            <div className="row about-info">

              <motion.div
                className="col-md-6"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.1,
                }}
              >
                <div className="info-box">

                  <strong>Name</strong>

                  <span>
                    Sahaya Siboni
                  </span>

                </div>
              </motion.div>


              <motion.div
                className="col-md-6"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.2,
                }}
              >
                <div className="info-box">

                  <strong>Email</strong>

                  <span>
                    csesahayasiboni@gmail.com
                  </span>

                </div>
              </motion.div>


              <motion.div
                className="col-md-6"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.3,
                }}
              >
                <div className="info-box">

                  <strong>Location</strong>

                  <span>
                    Tamil Nadu, India
                  </span>

                </div>
              </motion.div>


              <motion.div
                className="col-md-6"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.4,
                }}
              >
                <div className="info-box">

                  <strong>Freelance</strong>

                  <span className="available">
                    ● Available
                  </span>

                </div>
              </motion.div>

            </div>


            {/* ==============================
                    STATISTICS
            ============================== */}

            <div className="row about-stats">

              {[
                {
                  value: "4+",
                  title: "Projects",
                },
                {
                  value: "4",
                  title: "Internships",
                },
                {
                  value: "10+",
                  title: "Technologies",
                },
                {
                  value: "100%",
                  title: "Passion",
                },
              ].map((item, index) => (

                <motion.div
                  className="col-6 col-md-3 mb-3"
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                >

                  <div className="stat-card">

                    <h3>
                      {item.value}
                    </h3>

                    <span>
                      {item.title}
                    </span>

                  </div>

                </motion.div>

              ))}

            </div>


            {/* ==============================
                    HIRE BUTTON
            ============================== */}

            <motion.div
              className="hire-wrapper"
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.5,
              }}
            >

              <a
                href="#contact"
                className="hire-btn"
              >
                Hire Me
              </a>

            </motion.div>

          </div>

        </motion.div>

      </div>


      {/* ==============================
                  BOTTOM FADE
      ============================== */}

      <div className="about-bottom-fade"></div>

    </section>
  );
}

export default About;