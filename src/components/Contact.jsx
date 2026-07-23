import "../styles/Contact.css";
import { motion } from "framer-motion";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaDownload,
  FaUser,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* Heading */}
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span>GET IN TOUCH</span>

          <h2>
            Let's <span>Connect</span> 👋
          </h2>

          <p>
            Building innovative solutions through AI, Full Stack Development, and IoT. Let's connect!
          </p>

          <div className="heading-line"></div>
        </motion.div>

        <div className="contact-wrapper">

          {/* Left Side */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3>Reach Out to Me</h3>

            <p>
              I'm always open to discussing new ideas,
              internship opportunities and innovative AI projects.
            </p>

            <div className="info-card">
              <FaPhoneAlt className="icon" />
              <div>
                <h4>Phone</h4>
                <span>+91 XXXXX XXXXX</span>
              </div>
            </div>

            <div className="info-card">
              <FaEnvelope className="icon" />
              <div>
                <h4>Email</h4>
                <span>darshanpawar7072@gmail.com</span>
              </div>
            </div>

            <div className="info-card">
              <FaMapMarkerAlt className="icon" />
              <div>
                <h4>Location</h4>
                <span>Nashik, Maharashtra</span>
              </div>
            </div>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="info-card social-card"
            >
              <FaLinkedin className="icon" />
              <div>
                <h4>LinkedIn</h4>
                <span>linkedin.com/in/yourprofile</span>
              </div>
            </a>

            <a
              href="https://github.com/darshan7072"
              target="_blank"
              rel="noreferrer"
              className="info-card social-card"
            >
              <FaGithub className="icon" />
              <div>
                <h4>GitHub</h4>
                {/* <span>github.com/</span> */}
              </div>
            </a>

            <a
              href="/resume/Darshan_Resume.pdf"
              download
              className="resume-btn"
            >
              <FaDownload />
              Download Resume
            </a>
          </motion.div>

          {/* Right Side */}
          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3>
              <FaPaperPlane /> Send me a message
            </h3>

            <form>

              <label>Name</label>

              <div className="input-box">
                <FaUser />
                <input
                  type="text"
                  placeholder="John Doe"
                />
              </div>

              <label>Email</label>

              <div className="input-box">
                <FaEnvelope />
                <input
                  type="email"
                  placeholder="john@example.com"
                />
              </div>

              <label>Subject</label>

              <div className="input-box">
                <FaPaperPlane />
                <input
                  type="text"
                  placeholder="Let's work together"
                />
              </div>

              <label>Message</label>

              <div className="input-box textarea">
                <textarea
                  rows="6"
                  placeholder="How can I help you?"
                ></textarea>
              </div>

              <button type="submit">
                <FaPaperPlane />
                Send Message
              </button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}