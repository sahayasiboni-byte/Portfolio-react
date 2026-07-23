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
    <section id="contact">
      <div className="container">

        {/* Heading */}

        <motion.div
          className="contact-heading text-center"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h6>CONTACT ME</h6>
          <h2>Let's Build Something Amazing</h2>

          <p>
            I'm currently available for internships, freelance projects,
            and full-time opportunities. Feel free to reach out.
          </p>

        </motion.div>

        <div className="row align-items-center gy-5">

          {/* LEFT */}

          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="contact-card">

              <div className="contact-item">
                <div className="icon">
                  <FaEnvelope />
                </div>

                <div>
                  <h5>Email</h5>

                  <a href="mailto:csesahayasiboni@gmail.com">
                    csesahayasiboni@gmail.com
                  </a>

                </div>
              </div>

              <div className="contact-item">

                <div className="icon">
                  <FaPhoneAlt />
                </div>

                <div>

                  <h5>Phone</h5>

                  <a href="tel:+918438562549">
                    +91 8438562549
                  </a>

                </div>

              </div>

              <div className="contact-item">

                <div className="icon">
                  <FaMapMarkerAlt />
                </div>

                <div>

                  <h5>Location</h5>

                  <p>Tamil Nadu, India</p>

                </div>

              </div>

              <div className="social-links">

                <a
                  href="https://github.com/sahayasiboni-byte"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/sahaya-siboni-s-31108a25a"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="row">

                <div className="col-md-6">

                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                  />

                </div>

                <div className="col-md-6">

                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                  />

                </div>

              </div>

              <input
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                required
              ></textarea>

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                type="submit"
              >
                <FaPaperPlane />
                Send Message
              </motion.button>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;