import "../styles/Education.css";
import { motion } from "framer-motion";
import {
  FaUniversity,
  FaGraduationCap,
  FaSchool,
  FaCalendarAlt,
  FaStar,
  FaCircle,
} from "react-icons/fa";

function Education() {
  const education = [
    {
      icon: <FaUniversity />,
      title: "Bachelor of Technology",
      course: "Artificial Intelligence & Data Science",
      institute:
        "K.K. Wagh Institute of Engineering Education & Research, Nashik",
      year: "2023 - Present",
      score: "CGPA: 8.41",
      status: "Currently Pursuing",
      color: "primary",
    },
    {
      icon: <FaGraduationCap />,
      title: "Higher Secondary Certificate (HSC)",
      course: "Science",
      institute: "Janta English School & Jr. College, Saikheda",
      year: "2021 - 2023",
      score: "63.16%",
      status: "Completed",
      color: "success",
    },
    {
      icon: <FaSchool />,
      title: "Secondary School Certificate (SSC)",
      course: "SSC",
      institute: "Aadarsh Madhyamik Vidyalaya, Pimpalgaon Nipani",
      year: "2020 - 2021",
      score: "81.60%",
      status: "Completed",
      color: "success",
    },
  ];

  return (
    <section className="education" id="education">
      <motion.div
        className="edu-heading"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p>MY JOURNEY</p>
        <h2>Education</h2>
      </motion.div>

      <div className="edu-grid">
        {education.map((item, index) => (
          <motion.div
            className="edu-card"
            key={index}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="edu-icon">{item.icon}</div>

            <span className={`edu-status ${item.color}`}>
              <FaCircle />
              {item.status}
            </span>

            <h3>{item.title}</h3>

            <h5>{item.course}</h5>

            <p>{item.institute}</p>

            <div className="edu-bottom">
              <span>
                <FaCalendarAlt />
                {item.year}
              </span>

              <span className="score">
                <FaStar />
                {item.score}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Education;