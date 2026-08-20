import React from "react";
import { motion } from "framer-motion";
import "../styles/hobbies.css";

import hobbiesVideo from "../assets/skill_back.mp4";

import {
  FaLaptopCode,
  FaPalette,
  FaCamera,
  FaBookOpen,
  FaBrain,
  FaPlane,
} from "react-icons/fa";

const hobbies = [
  {
    icon: <FaLaptopCode />,
    title: "Coding",
    description:
      "I enjoy building responsive websites, full-stack applications, and solving programming challenges.",
  },
  {
    icon: <FaPalette />,
    title: "UI/UX Design",
    description:
      "Designing modern interfaces, wireframes, prototypes, and improving user experiences using Figma.",
  },
  {
    icon: <FaBrain />,
    title: "Learning AI",
    description:
      "Exploring Machine Learning, Computer Vision, TensorFlow, OpenCV, and modern AI technologies.",
  },
  {
    icon: <FaBookOpen />,
    title: "Reading",
    description:
      "Learning new programming languages, frameworks, and software development best practices.",
  },
  {
    icon: <FaCamera />,
    title: "Photography",
    description:
      "Capturing beautiful moments and finding inspiration through creative photography.",
  },
  {
    icon: <FaPlane />,
    title: "Travel",
    description:
      "Exploring new places, cultures, and gathering ideas for creative digital products.",
  },
];

function Hobbies() {
  return (
    <section id="hobbies">

      {/* ==============================
          BACKGROUND VIDEO
      ============================== */}

      <video
        className="hobbies-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={hobbiesVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>


      {/* ==============================
          VIDEO OVERLAY
      ============================== */}

      <div className="hobbies-overlay"></div>


      {/* ==============================
          CONTENT
      ============================== */}

      <div className="container hobbies-content">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <h5>MY HOBBIES</h5>

          <h2>What I Love Doing</h2>

          <p>
            Beyond software development, I enjoy activities that inspire
            creativity, continuous learning, and innovation.
          </p>

        </motion.div>


        <div className="row">

          {hobbies.map((item, index) => (

            <motion.div
              className="col-lg-4 col-md-6 mb-4"
              key={index}
              initial={{
                opacity: 0,
                y: 80,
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

              <motion.div
                className="hobby-card"
                whileHover={{
                  y: -12,
                  scale: 1.03,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >

                <motion.div
                  className="hobby-icon"
                  whileHover={{
                    rotate: 360,
                    scale: 1.2,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                >
                  {item.icon}
                </motion.div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </motion.div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Hobbies;