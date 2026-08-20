import React from "react";
import { motion } from "framer-motion";
import "../styles/qualification.css";
import {
  FaGraduationCap,
  FaBriefcase,
} from "react-icons/fa";
import educationVideo from "../assets/education.mp4";

const education = [
  {
    degree: "Bachelor of Engineering",
    specialization: "Computer Science & Engineering",
    college: "Arunachala College of Engineering for Women",
    university: "Anna University",
    duration: "2021 - 2025",
    cgpa: "CGPA: 8.17 / 10",
  },
];

const experience = [
  {
    role: "Programming Developer (Technical Trainer)",
    company: "E-max Computer Education",
    duration: "May 2026 - Present",
    description:
      "Teaching Python, Full Stack Development, AI, Data Science, Java, C, and C++. Conduct hands-on coding sessions and guide students through practical projects.",
  },
  {
    role: "Python Full Stack Developer Intern",
    company: "Alo Infotech, Nagercoil",
    duration: "Oct 2025 - Mar 2026",
    description:
      "Built reusable React.js components, integrated Django REST APIs, improved UI performance, and resolved application issues.",
  },
  {
    role: "UI/UX Designer",
    company: "AK Technology",
    duration: "Jun 2025 - Aug 2025",
    description:
      "Designed modern user interfaces and interactive Figma prototypes while collaborating with developers for implementation.",
  },
  {
    role: "UI/UX Design Intern",
    company: "Techvolt",
    duration: "Jul 2024",
    description:
      "Created wireframes and high-fidelity UI prototypes using Figma following user-centered design principles.",
  },
];

function Qualification() {
  return (
    <section id="qualification">

      {/* Background Video */}
      <video
        className="qualification-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src={educationVideo}
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="qualification-overlay"></div>

      <div className="container qualification-content">

        <motion.div
          className="qualification-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h5>MY JOURNEY</h5>

          <h2>Qualification & Experience</h2>

          <p>
            My academic background and professional experience in software
            development, UI/UX design, and technical training.
          </p>
        </motion.div>

        <div className="qualification-container">

          {/* Education */}
          <motion.div
            className="qualification-box"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="qualification-title">
              <FaGraduationCap />
              <h3>Education</h3>
            </div>

            {education.map((item, index) => (
              <div className="qualification-card" key={index}>

                <span className="qualification-year">
                  {item.duration}
                </span>

                <h4>{item.degree}</h4>

                <h5>{item.specialization}</h5>

                <p>{item.college}</p>

                <small>{item.university}</small>

                <div className="cgpa">
                  {item.cgpa}
                </div>

              </div>
            ))}

          </motion.div>

          {/* Experience */}
          <motion.div
            className="qualification-box"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="qualification-title">
              <FaBriefcase />
              <h3>Experience</h3>
            </div>

            {experience.map((item, index) => (

              <motion.div
                className="qualification-card"
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >

                <span className="qualification-year">
                  {item.duration}
                </span>

                <h4>{item.role}</h4>

                <h5>{item.company}</h5>

                <p>{item.description}</p>

              </motion.div>

            ))}

          </motion.div>

        </div>
      </div>

    </section>
  );
}

export default Qualification;