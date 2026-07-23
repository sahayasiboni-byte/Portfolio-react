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
  return (
    <section id="contact">
      <div className="container">

        <motion.div
          className="contact-heading text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6>CONTACT</h6>
          <h2>Let's Work Together</h2>
          <p>
            Have a project in mind? Feel free to contact me anytime.
          </p>
        </motion.div>

        <div className="row align-items-center">

          {/* Contact Information */}

          <motion.div
            className="col-lg-5 mb-5"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="contact-card">

              <div className="contact-item">
                <FaEnvelope className="icon" />
                <div>
                  <h5>Email</h5>
                  <p>csesahayasiboni@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <FaPhoneAlt className="icon" />
                <div>
                  <h5>Phone</h5>
                  <p>+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="contact-item">
                <FaMapMarkerAlt className="icon" />
                <div>
                  <h5>Location</h5>
                  <p>Tamil Nadu, India</p>
                </div>
              </div>

              <div className="contact-item">
                <FaGithub className="icon" />
                <div>
                  <h5>GitHub</h5>

                  <a
                    href="https://github.com/sahayasiboni-byte"
                    target="_blank"
                    rel="noreferrer"
                  >
                    github.com/sahayasiboni-byte
                  </a>

                </div>
              </div>

              <div className="contact-item">
                <FaLinkedin className="icon" />
                <div>
                  <h5>LinkedIn</h5>

                  <a
                    href="https://linkedin.com/in/sahaya-siboni-s-31108a25a"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Profile
                  </a>

                </div>
              </div>

            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <form className="contact-form">

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                required
              />

              <input
                type="text"
                placeholder="Subject"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

              <button type="submit">
                <FaPaperPlane /> Send Message
              </button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;