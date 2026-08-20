import React from "react";
import { motion } from "framer-motion";
import "../styles/contact.css";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";


function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");
  };


  return (

    <section id="contact" className="contact-section">

      {/* =================================
          CONTACT CONTENT
      ================================= */}

      <div className="container contact-content">


        {/* =================================
            HEADING
        ================================= */}

        <motion.div
          className="contact-heading text-center"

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
            duration: 0.8,
          }}
        >

          <h6>
            CONTACT ME
          </h6>

          <h2>
            Let's Build Something Amazing
          </h2>

          <p>
            I'm currently available for internships, freelance projects,
            and full-time opportunities. Feel free to reach out.
          </p>

        </motion.div>



        {/* =================================
            CONTACT ROW
        ================================= */}

        <div className="row align-items-stretch gy-4">


          {/* =================================
              LEFT CONTACT INFORMATION
          ================================= */}

          <motion.div
            className="col-lg-5"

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
              duration: 0.8,
            }}
          >

            <div className="contact-info-card">


              {/* EMAIL */}

              <motion.div
                className="contact-item"

                whileHover={{
                  x: 8,
                }}

                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >

                <motion.div
                  className="contact-icon"

                  whileHover={{
                    rotate: 360,
                    scale: 1.15,
                  }}

                  transition={{
                    duration: 0.6,
                  }}
                >
                  <FaEnvelope />
                </motion.div>


                <div className="contact-details">

                  <h5>
                    Email
                  </h5>

                  <a href="mailto:csesahayasiboni@gmail.com">
                    csesahayasiboni@gmail.com
                  </a>

                </div>

              </motion.div>



              {/* PHONE */}

              <motion.div
                className="contact-item"

                whileHover={{
                  x: 8,
                }}

                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >

                <motion.div
                  className="contact-icon"

                  whileHover={{
                    rotate: 360,
                    scale: 1.15,
                  }}

                  transition={{
                    duration: 0.6,
                  }}
                >
                  <FaPhoneAlt />
                </motion.div>


                <div className="contact-details">

                  <h5>
                    Phone
                  </h5>

                  <a href="tel:+918438562549">
                    +91 8438562549
                  </a>

                </div>

              </motion.div>



              {/* LOCATION */}

              <motion.div
                className="contact-item"

                whileHover={{
                  x: 8,
                }}

                transition={{
                  type: "spring",
                  stiffness: 300,
                }}
              >

                <motion.div
                  className="contact-icon"

                  whileHover={{
                    rotate: 360,
                    scale: 1.15,
                  }}

                  transition={{
                    duration: 0.6,
                  }}
                >
                  <FaMapMarkerAlt />
                </motion.div>


                <div className="contact-details">

                  <h5>
                    Location
                  </h5>

                  <p>
                    Tamil Nadu, India
                  </p>

                </div>

              </motion.div>



              {/* =================================
                  SOCIAL LINKS
              ================================= */}

              <div className="social-links">

                <motion.a
                  href="https://github.com/sahayasiboni-byte"
                  target="_blank"
                  rel="noreferrer"

                  whileHover={{
                    y: -7,
                    scale: 1.1,
                  }}

                  whileTap={{
                    scale: 0.9,
                  }}
                >
                  <FaGithub />
                </motion.a>


                <motion.a
                  href="https://www.linkedin.com/in/sahaya-siboni-s-31108a25a"
                  target="_blank"
                  rel="noreferrer"

                  whileHover={{
                    y: -7,
                    scale: 1.1,
                  }}

                  whileTap={{
                    scale: 0.9,
                  }}
                >
                  <FaLinkedin />
                </motion.a>

              </div>

            </div>

          </motion.div>



          {/* =================================
              CONTACT FORM
          ================================= */}

          <motion.div
            className="col-lg-7"

            initial={{
              opacity: 0,
              x: 80,
            }}

            whileInView={{
              opacity: 1,
              x: 0,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              duration: 0.8,
            }}
          >

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >


              {/* NAME + EMAIL */}

              <div className="row">

                <div className="col-md-6">

                  <div className="input-group">

                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                    />

                  </div>

                </div>


                <div className="col-md-6">

                  <div className="input-group">

                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                    />

                  </div>

                </div>

              </div>



              {/* SUBJECT */}

              <div className="input-group">

                <input
                  type="text"
                  placeholder="Subject"
                  required
                />

              </div>



              {/* MESSAGE */}

              <div className="input-group">

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  required
                ></textarea>

              </div>



              {/* BUTTON */}

              <motion.button

                type="submit"

                whileHover={{
                  scale: 1.04,
                  y: -3,
                }}

                whileTap={{
                  scale: 0.96,
                }}
              >

                <FaPaperPlane />

                <span>
                  Send Message
                </span>

              </motion.button>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
}


export default Contact;