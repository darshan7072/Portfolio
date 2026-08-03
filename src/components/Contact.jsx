import "../styles/Contact.css";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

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

  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {

    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_mwt1txt",
        "template_a9tmrov",
        form.current,
        "31qB4CymtxdJAaQvE"
      )

      .then(() => {

        alert("✅ Message Sent Successfully!");

        form.current.reset();

        setLoading(false);

      })

      .catch((error) => {

        console.log(error);

        alert(error.text || "❌ Failed to send message.");

        setLoading(false);

      });

  };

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
            Building innovative solutions through AI,
            Full Stack Development and IoT.
            Let's connect!
          </p>

          <div className="heading-line"></div>

        </motion.div>

        <div className="contact-wrapper">

          {/* LEFT */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
          >

            <h3>Reach Out to Me</h3>

            <p>
              I'm always open to discussing
              internships, AI projects,
              collaborations and freelance work.
            </p>

            <div className="info-card">
              <FaPhoneAlt className="icon" />
              <div>
                <h4>Phone</h4>
                <span>+91 XXXXX XXXXX</span>
              </div>
            </div>

            <a
              href="mailto:darshanpawar7072@gmail.com"
              className="info-card social-card"
            >
              <FaEnvelope className="icon" />
              <div>
                <h4>Email</h4>
                <span>darshanpawar7072@gmail.com</span>
              </div>
            </a>

            <div className="info-card">
              <FaMapMarkerAlt className="icon" />
              <div>
                <h4>Location</h4>
                <span>Nashik, Maharashtra</span>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/darshan-pawar-47a3a8299"
              target="_blank"
              rel="noreferrer"
              className="info-card social-card"
            >

              <FaLinkedin className="icon" />

              <div>

                <h4>LinkedIn</h4>

                <span>
                  linkedin.com/in/darshan-pawar-47a3a8299
                </span>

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

                <span>
                  github.com/darshan7072
                </span>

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
                    {/* RIGHT */}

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

            <form ref={form} onSubmit={sendEmail}>

              {/* Name */}

              <label>Name</label>

              <div className="input-box">

                <FaUser />

                <input
                  type="text"
                  name="from_name"
                  placeholder="Enter your name"
                  required
                />

              </div>

              {/* Email */}

              <label>Email</label>

              <div className="input-box">

                <FaEnvelope />

                <input
                  type="email"
                  name="from_email"
                  placeholder="Enter your email"
                  required
                />

              </div>

              {/* Subject */}

              <label>Subject</label>

              <div className="input-box">

                <FaPaperPlane />

                <input
                  type="text"
                  name="subject"
                  placeholder="Project / Internship / Collaboration"
                  required
                />

              </div>

              {/* Message */}

              <label>Message</label>

              <div className="input-box textarea">

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  required
                ></textarea>

              </div>

              <button
                type="submit"
                disabled={loading}
              >

                <FaPaperPlane />

                {loading ? "Sending..." : "Send Message"}

              </button>

            </form>

          </motion.div>

        </div>

      </div>

    </section>

  );
}