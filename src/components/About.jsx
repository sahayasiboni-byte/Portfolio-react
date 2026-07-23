import React from "react";
import { motion } from "framer-motion";
import about from "../assets/about.jpeg";
import "../styles/about.css";

function About() {
  return (
    <section id="about">
      <div className="container">

        {/* Heading */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6 className="text-primary fw-bold">ABOUT ME</h6>

          <h2 className="fw-bold">Know Me Better</h2>

          <p className="text-muted">
            Passionate about creating modern websites and beautiful user
            experiences.
          </p>
        </motion.div>

        <div className="row align-items-center">

          {/* Left Side */}

          <motion.div
            className="col-lg-5 text-center mb-4"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src={about}
              alt="About"
              className="img-fluid"
              style={{
                maxWidth: "380px",
                animation: "float 3s ease-in-out infinite",
              }}
            />
          </motion.div>

          {/* Right Side */}

          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <h2 className="fw-bold mb-3">
              Hi, I'm{" "}
              <span className="text-primary">
                Sahaya Siboni
              </span>
            </h2>

            <h5 className="text-secondary mb-4">
              Full Stack Developer | UI/UX Designer
            </h5>

            <p className="text-muted">
              I am a passionate Full Stack Developer and UI/UX Designer who
              enjoys building responsive, user-friendly, and visually appealing
              web applications. I love transforming ideas into real-world
              digital solutions using modern technologies.
            </p>

            <p className="text-muted">
              I have experience with HTML, CSS, JavaScript, React, Python,
              Django, MySQL, Bootstrap, and Figma. I continuously improve my
              skills by learning new technologies and creating innovative
              projects.
            </p>

            {/* Personal Info */}

            <div className="row mt-4">

              <div className="col-md-6 mb-3">
                <strong>Name :</strong> Sahaya Siboni
              </div>

              <div className="col-md-6 mb-3">
                <strong>Email :</strong> csesahayasiboni@gmail.com
              </div>

              <div className="col-md-6 mb-3">
                <strong>Location :</strong> Tamil Nadu, India
              </div>

              <div className="col-md-6 mb-3">
                <strong>Freelance :</strong>
                <span className="text-success"> Available</span>
              </div>

            </div>

            {/* Statistics */}

            <div className="row text-center mt-4">

              {[
                { value: "4+", title: "Projects" },
                { value: "4", title: "Internships" },
                { value: "10+", title: "Technologies" },
                { value: "100%", title: "Passion" },
              ].map((item, index) => (

                <motion.div
                  className="col-6 col-md-3 mb-3"
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.2,
                  }}
                >

                  <div className="shadow rounded-3 p-3 bg-white">

                    <h3 className="text-primary fw-bold">
                      {item.value}
                    </h3>

                    <small>{item.title}</small>

                  </div>

                </motion.div>

              ))}

            </div>

            {/* Button */}

            <motion.div
              className="mt-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <a
                href="#contact"
                className="btn btn-primary px-4 py-2"
              >
                Hire Me
              </a>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;