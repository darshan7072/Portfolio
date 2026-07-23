import "../styles/Projects.css";
import { motion } from "framer-motion";

import agromitra from "../assets/projects/agromitra.png";
import hydroleak from "../assets/projects/hydroleak.png";
import teaching from "../assets/projects/teaching.png";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "AgroMitra",
    image: agromitra,
    description:
      "Smart agriculture platform providing crop suggestions, disease detection, weather forecasting, mandi prices and government schemes for farmers.",
    tech: ["React", "Node.js", "MongoDB", "Express","CSS"],
    github: "https://github.com/darshan7072",
    live: "",
  },

  {
  title: "RAG-Based AI Teaching Assistant",
  image: teaching,
  description:
    "An AI-powered teaching assistant built using Retrieval-Augmented Generation (RAG). It answers students' questions using uploaded study materials with semantic search, embeddings, and LLM-based responses.",
  tech: [
    "Python",
    "Flask",
    "RAG",
    "Ollama",
    "Llama 3.2",
    "Embeddings",
  ],
  github: "https://github.com/darshan7072/RAG-Based-Ai-Teaching-Assistant",
  live: "#",
},

  {
    title: "HydroLeak",
    image: hydroleak,
    description:
      "IoT-based water leakage detection system using ESP32 with real-time monitoring and alert generation.",
    tech: ["ESP32", "IoT", "Firebase", "Arduino","Water Flow Sensor","GPS"],
    github: "https://github.com/darshan7072/HydroLeak-IoT-Based-Water-Leakage-Monitoring-System",
    // live: "#",
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          My <span>Projects</span>
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          Some of the projects that showcase my skills in Web Development,
          Artificial Intelligence, Machine Learning and IoT.
        </motion.p>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <motion.div
              className="project-card"
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
            >

              <div className="project-image">

                <img src={project.image} alt={project.title} />

              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {project.tech.map((tech, i) => (
                    <span key={i}>{tech}</span>
                  ))}

                </div>

               <div className="project-buttons">
  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub /> GitHub
  </a>

  {project.live && (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaExternalLinkAlt /> Live Demo
    </a>
  )}
</div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}