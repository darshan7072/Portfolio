import "../styles/Education.css";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaUniversity,
  FaGraduationCap,
  FaSchool,
  FaCalendarAlt,
  FaStar,
  FaFilePdf,
} from "react-icons/fa";

import MarksheetModal from "./MarksheetModal";

// import FY from "../assets/marksheets/FY_Marksheet.pdf";
// import SY from "../assets/marksheets/SY_Marksheet.pdf";
// import TY from "../assets/marksheets/sem6.pdf";
// import HSC from "../assets/marksheets/HSC_Marksheet.pdf";
// import SSC from "../assets/marksheets/SSC_Marksheet.pdf";

function Education() {
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [title, setTitle] = useState("");

  const openPdf = (pdf, title) => {
    setSelectedPdf(pdf);
    setTitle(title);
  };

  const closePdf = () => {
    setSelectedPdf(null);
    setTitle("");
  };

  return (
    <section className="education" id="education">
      <div className="education-overlay"></div>

      <motion.div
        className="edu-heading"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p>MY JOURNEY</p>
        <h2>Education</h2>
      </motion.div>

      <div className="edu-grid">

        {/* ================= BTECH ================= */}

        <motion.div
          className="edu-card"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="edu-icon">
            <FaUniversity />
          </div>

          <h3>B.Tech Artificial Intelligence & Data Science</h3>

          <h4>
            K.K. Wagh Institute of Engineering Education &
            Research, Nashik
          </h4>

          <div className="edu-bottom">
            <span>
              <FaCalendarAlt /> 2023 – Present
            </span>

             
          </div>

          <div className="records">
            <h4>📚 Academic Records</h4>

            <div className="record-buttons">

              <button
                onClick={() =>
                  openPdf(FY, "First Year Marksheet")
                }
              >
                <FaFilePdf /> First Year
              </button>

              <button
                onClick={() =>
                  openPdf(SY, "Second Year Marksheet")
                }
              >
                <FaFilePdf /> Second Year
              </button>

              <button
                onClick={() =>
                  openPdf(TY, "Third Year Marksheet")
                }
              >
                <FaFilePdf /> Third Year
              </button>

            </div>
          </div>
        </motion.div>

        {/* ================= HSC ================= */}

        <motion.div
          className="edu-card"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
        >
          <div className="edu-icon">
            <FaGraduationCap />
          </div>

          <h3>Higher Secondary Certificate (HSC)</h3>

          <h4>
            Janta English School & Jr. College,
            Saikheda
          </h4>

          <div className="edu-bottom">
            <span>
              <FaCalendarAlt /> 2021 – 2023
            </span>

            <span>
              <FaStar /> 63.16%
            </span>
          </div>

          <div className="records">

            <h4>📚 Academic Records</h4>

            <button
              onClick={() =>
                openPdf(HSC, "HSC Marksheet")
              }
            >
              <FaFilePdf /> View Marksheet
            </button>

          </div>
        </motion.div>

        {/* ================= SSC ================= */}

        <motion.div
          className="edu-card"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: .4 }}
        >
          <div className="edu-icon">
            <FaSchool />
          </div>

          <h3>Secondary School Certificate (SSC)</h3>

          <h4>
            Aadarsh Madhyamik Vidyalaya,
            Pimpalgaon Nipani
          </h4>

          <div className="edu-bottom">
            <span>
              <FaCalendarAlt /> 2020 – 2021
            </span>

            <span>
              <FaStar /> 81.60%
            </span>
          </div>

          <div className="records">

            <h4>📚 Academic Records</h4>

            <button
              onClick={() =>
                openPdf(SSC, "SSC Marksheet")
              }
            >
              <FaFilePdf /> View Marksheet
            </button>

          </div>
        </motion.div>

      </div>

      <MarksheetModal
        isOpen={selectedPdf !== null}
        pdf={selectedPdf}
        title={title}
        onClose={closePdf}
      />
    </section>
  );
}

export default Education;