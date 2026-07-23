import "../styles/Hero.css";
import profile from "../assets/images/profile.jpg";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT */}
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >

        <p className="hero-greeting">
          👋 Hello, I'm
        </p>

        <h1 className="hero-title">
          Darshan <span>Pawar</span>
        </h1>

        <TypeAnimation
          sequence={[
            "AI & Data Science Engineer",
            2000,
            "Full Stack Developer",
            2000,
            "Machine Learning Enthusiast",
            2000,
          ]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
          className="hero-subtitle"
        />

        <p className="hero-description">
          Passionate AI & Data Science undergraduate with hands-on
          experience in Full Stack Development, Machine Learning,
          IoT Systems, Artificial Intelligence, and Web Development.
        </p>

        <div className="hero-buttons">

          <a
            href="/resume/Resume.pdf"
            download
            className="btn btn-primary"
          >
            Download Resume
          </a>

          <a
            href="#contact"
            className="btn btn-outline"
          >
            Contact Me
          </a>

        </div>

        <div className="hero-social">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:yourmail@gmail.com">
            <FaEnvelope />
          </a>

        </div>

      </motion.div>

      {/* RIGHT */}
      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >

        <img
          src={profile}
          alt="Darshan Pawar"
        />

      </motion.div>

    </section>
  );
}

export default Hero;