import "../styles/Skills.css";
import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaChartBar,
  FaCode,
} from "react-icons/fa";

import {
  SiC,
  SiCplusplus,
  SiFlask,
  SiMongodb,
  SiMysql,
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiOpencv,
  SiJupyter,
  SiGooglecolab,
  SiAnaconda,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "C", icon: <SiC /> },
      { name: "C++", icon: <SiCplusplus /> },
      { name: "Python", icon: <FaPython /> },
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <FaJs /> },
    ],
  },

  {
    title: "Web Development",
    skills: [
      { name: "HTML", icon: <FaHtml5 /> },
      { name: "CSS", icon: <FaCss3Alt /> },
      { name: "React", icon: <FaReact /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Flask", icon: <SiFlask /> },
    ],
  },

  {
    title: "AI & Machine Learning",
    skills: [
      { name: "NumPy", icon: <SiNumpy /> },
      { name: "Pandas", icon: <SiPandas /> },
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
      { name: "TensorFlow", icon: <SiTensorflow /> },
      { name: "OpenCV", icon: <SiOpencv /> },
      { name: "Matplotlib", icon: <FaChartBar /> },
    ],
  },

  {
    title: "Tools & Database",
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "VS Code", icon: <FaCode /> },
      { name: "Jupyter", icon: <SiJupyter /> },
      { name: "Colab", icon: <SiGooglecolab /> },
      { name: "Anaconda", icon: <SiAnaconda /> },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">
            My <span>Skills</span>
          </h2>

          <p className="section-subtitle">
            Technologies and tools I use to build modern web applications and
            AI-powered solutions.
          </p>
        </motion.div>

        <div className="skills-wrapper">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="category"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
            >
              <h3>{category.title}</h3>

              <div className="skills-grid">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={i}
                    className="skill-card"
                    whileHover={{
                      scale: 1.05,
                      y: -5,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="skill-icon">{skill.icon}</div>

                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}