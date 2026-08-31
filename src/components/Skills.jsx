import React from "react";
import { motion } from "framer-motion";
import "../styles/skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaPaintBrush,
  FaPencilAlt,
  FaDatabase,
  FaChartBar,
  FaCode,
} from "react-icons/fa";

import {
  SiBootstrap,
  SiDjango,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiOpencv,
  SiMatplotlib,
  SiSeaborn,
} from "react-icons/si";

import {SiBootstrap,SiDjango,SiMysql,} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: <FaHtml5 />, percent: 95 },
      { name: "CSS3", icon: <FaCss3Alt />, percent: 90 },
      { name: "JavaScript", icon: <FaJs />, percent: 85 },
      { name: "React.js", icon: <FaReact />, percent: 90 },
      { name: "Bootstrap", icon: <SiBootstrap />, percent: 90 },
    ],
  },

  {
    title: "Backend Development",
    skills: [
      { name: "Python", icon: <FaPython />, percent: 90 },
      { name: "Django", icon: <SiDjango />, percent: 85 },
      { name: "MySQL", icon: <SiMysql />, percent: 80 },
      { name: "Java", icon: <FaJava />, percent: 75 },
    ],
  },

  {
  title: "Data Science & Machine Learning",
  skills: [
    { name: "NumPy", icon: <SiNumpy />, percent: 85 },
    { name: "Pandas", icon: <SiPandas />, percent: 85 },
    { name: "Scikit-learn", icon: <SiScikitlearn />, percent: 80 },
    { name: "TensorFlow", icon: <SiTensorflow />, percent: 75 },
    { name: "OpenCV", icon: <SiOpencv />, percent: 80 },
    { name: "Matplotlib", icon: <SiMatplotlib />, percent: 85 },
    { name: "Seaborn", icon: <SiSeaborn />, percent: 80 },
    { name: "Data Structures", icon: <FaCode />, percent: 85 },
  ],
},

  {
    title: "Tools & Design",
    skills: [
      { name: "Git", icon: <FaGitAlt />, percent: 85 },
      { name: "GitHub", icon: <FaGithub />, percent: 90 },
      { name: "Figma", icon: <FaFigma />, percent: 95 },
      { name: "Canva", icon: <FaPaintBrush />, percent: 95 },
      { name: "Photoshop", icon: <FaPaintBrush />, percent: 80 },
      { name: "Illustrator", icon: <FaPencilAlt />, percent: 75 },
    ],
  },

  
];

function Skills() {
  return (
    <section id="skills" className="skills-section">

      {/* ==============================
          SKILLS CONTENT
      ============================== */}

      <div className="container skills-content">

        {/* Heading */}

        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <h6 className="section-subtitle">
            MY SKILLS
          </h6>

          <h2 className="section-title">
            Technical Skills
          </h2>

          <p className="section-description">
            I specialize in modern web development, UI/UX design, and backend
            technologies to create responsive, scalable, and user-friendly
            applications.
          </p>

        </motion.div>


        {/* ==============================
            SKILL CATEGORIES
        ============================== */}

        {skillCategories.map((category, categoryIndex) => (

          <div
            className="skill-category mb-5"
            key={categoryIndex}>

            {/* Category Title */}

            <motion.h3
              className="category-title mb-4"
              initial={{
                opacity: 0,
                x: -80,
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
              {category.title}
            </motion.h3>


            {/* Skills */}

            <div className="row">

              {category.skills.map((skill, index) => (

                <motion.div
                  className="col-lg-4 col-md-6 mb-4"
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 80,
                    scale: 0.9,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                  }}
                >

                  {/* Skill Card */}

                  <motion.div
                    className="skill-card"
                    whileHover={{
                      y: -12,
                      scale: 1.03,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                  >

                    {/* Skill Header */}

                    <div className="skill-header">

                      {/* Icon */}

                      <motion.div
                        className="skill-icon"
                        whileHover={{
                          rotate: 360,
                          scale: 1.2,
                        }}
                        transition={{
                          duration: 0.6,
                        }}
                      >
                        {skill.icon}
                      </motion.div>


                      {/* Skill Name + Percentage */}

                      <div className="skill-info">

                        <h5>
                          {skill.name}
                        </h5>

                        <span>
                          {skill.percent}%
                        </span>

                      </div>

                    </div>


                    {/* Progress Bar */}

                    <div className="progress mt-3">

                      <motion.div
                        className="progress-bar"
                        initial={{
                          width: 0,
                        }}
                        whileInView={{
                          width: `${skill.percent}%`,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          duration: 1.5,
                          ease: "easeOut",
                        }}
                      />

                    </div>

                  </motion.div>

                </motion.div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;