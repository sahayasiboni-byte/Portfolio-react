import React from "react";
import { motion } from "framer-motion";
import "../styles/project.css";

import restaurant from "../assets/restaurant.png";
import shoe from "../assets/shoe.png";
import travel from "../assets/travel.png";
import emotion from "../assets/face.png";

const projects = [
  {
    title: "Restaurant Website",
    image: restaurant,
    description:
      "A responsive restaurant website built using HTML, CSS, and Bootstrap with a modern UI and smooth animations.",
    tech: ["HTML", "CSS", "Bootstrap"],
    github: "https://github.com/sahayasiboni-byte/",
    live: "https://restaurant-website-two-tan.vercel.app/",
  },
  {
    title: "Shoe E-Commerce",
    image: shoe,
    description:
      "A full-stack React e-commerce website with product management, shopping cart, responsive design, and Django backend.",
    tech: ["React", "Django", "MySQL"],
    github: "https://github.com/sahayasiboni-byte/",
    live: "https://shoe-website-rose-eight.vercel.app/",
    backend: "https://shoe-backend-oz5k.onrender.com",
  },
  {
    title: "Travel App UI/UX",
    image: travel,
    description:
      "A modern travel mobile application designed in Figma featuring destination discovery, hotel booking, itinerary planning, and an intuitive user experience.",
    tech: ["Figma", "UI/UX", "Prototype"],
    github: "https://github.com/sahayasiboni-byte/",
    live: "https://www.figma.com/proto/0Ni2215ELIUjeb4MldKLv0/Own-Project?node-id=14-3",
  },
  {
    title: "Face Emotion Detection",
    image: emotion,
    description:
      "Developed a real-time Facial Emotion Detection web application that identifies human emotions from webcam input or uploaded images using Deep Learning and Computer Vision techniques.",
    tech: ["Python",
"Streamlit",
"TensorFlow",
"Keras",
"OpenCV",
"NumPy",
"Pillow (PIL)",
"Matplotlib",
"Git & GitHub"],
    github: "https://github.com/sahayasiboni-byte/",
    
  },
];

function Projects() {
  return (
    <section id="projects">
      <div className="container">

        <motion.div
          className="text-center project-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6>MY PROJECTS</h6>
          <h2>Latest Works</h2>
          <p>
            Explore some of my recent web development, UI/UX, and AI projects.
          </p>
        </motion.div>

        <div className="row">

          {projects.map((project, index) => (

            <motion.div
              className="col-lg-4 col-md-6 mb-4"
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
            >

              <motion.div
                className="card project-card h-100"
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 250,
                }}
              >

                <div className="project-image">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="card-img-top"
                  />

                </div>

                <div className="card-body d-flex flex-column">

                  <h4>{project.title}</h4>

                  <p>{project.description}</p>

                  <div className="tech-stack">

                    {project.tech.map((tech, i) => (
                      <span key={i} className="badge">
                        {tech}
                      </span>
                    ))}

                  </div>

                  <div className="project-buttons mt-auto">

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-dark"
                    >
                      GitHub
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      {project.title === "Travel App UI/UX"
                        ? "Prototype"
                        : "Live Demo"}
                    </a>

                    {project.backend && (
                      <a
                        href={project.backend}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-success"
                      >
                        Backend
                      </a>
                    )}

                  </div>

                </div>

              </motion.div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;