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
} from "react-icons/fa";

import {
  SiMongodb,
  SiMysql,
  SiFlask,
  SiCplusplus,
  SiC,
} from "react-icons/si";
import {
  SiNumpy,
  SiPandas,
  SiScikitlearn,
  SiTensorflow,
  SiOpencv,
  SiJupyter,
  SiGooglecolab,
  SiAnaconda,
} from "react-icons/si";

import { FaChartBar } from "react-icons/fa";

import { FaCode } from "react-icons/fa";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", icon: <SiC /> },
      { name: "C++", icon: <SiCplusplus /> },
      { name: "Python", icon: <FaPython /> },
      { name: "JavaScript", icon: <FaJs /> },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML5", icon: <FaHtml5 /> },
      { name: "CSS3", icon: <FaCss3Alt /> },
      { name: "React.js", icon: <FaReact /> },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Flask", icon: <SiFlask /> },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "MySQL", icon: <SiMysql /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      {  name: "VS Code", icon: <FaCode /> },
    ],
  },

  {
  title: "AI / Machine Learning",
  skills: [
    { name: "NumPy", icon: <SiNumpy /> },
    { name: "Pandas", icon: <SiPandas /> },
    { name: "Scikit-learn", icon: <SiScikitlearn /> },
    { name: "TensorFlow", icon: <SiTensorflow /> },
    { name: "OpenCV", icon: <SiOpencv /> },
    { name: "Matplotlib", icon: <FaChartBar /> },
    { name: "Jupyter Notebook", icon: <SiJupyter /> },
    { name: "Google Colab", icon: <SiGooglecolab /> },
    { name: "Anaconda", icon: <SiAnaconda /> },
  ],
},
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <p className="section-subtitle">
          Technologies, programming languages and tools that I use to build
          modern web applications and AI-powered solutions.
        </p>

       {skillCategories.map((category, index) => (
  <motion.div
    className="category"
    key={index}
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.8,
      delay: 0.3 + index * 0.2,
      ease: "easeOut",
    }}
    viewport={{
      once: true,
      amount: 0.2,
    }}
  >
    <h3>{category.title}</h3>

    <div className="skills-grid">
      {category.skills.map((skill, i) => (
        <motion.div
          className="skill-card"
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            delay: i * 0.08,
          }}
          viewport={{ once: true }}
          whileHover={{
            y: -10,
            scale: 1.05,
          }}
        >
          <div className="skill-icon">{skill.icon}</div>

          <h4>{skill.name}</h4>
        </motion.div>
      ))}
    </div>
  </motion.div>
))}
      </div>
    </section>
  );
}
