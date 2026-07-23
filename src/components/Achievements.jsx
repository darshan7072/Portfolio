import "../styles/Achievements.css";
import { motion } from "framer-motion";
import ImageCarousel from "./ImageCarousel";

// ---------- Pitch Images ----------
import pitch1 from "../assets/achievements/pitch/pitch1.jpeg";
import pitch2 from "../assets/achievements/pitch/pitch2.jpeg";
import pitch3 from "../assets/achievements/pitch/pitch3.jpg";
import pitch4 from "../assets/achievements/pitch/pitch4.jpg";

// ---------- IoT Images ----------
import iot1 from "../assets/achievements/iot/iot1.jpeg";
import iot2 from "../assets/achievements/iot/iot2.jpeg";
import iot3 from "../assets/achievements/iot/iot3.jpg";
import iot4 from "../assets/achievements/iot/iot4.jpg";

// ---------- Workshop + YUKTI Images ----------
import yukti1 from "../assets/achievements/yokti/yukti1.jpeg";
import yukti2 from "../assets/achievements/yokti/yukti2.jpeg";
import yukti3 from "../assets/achievements/yokti/yukti3.jpeg";
import yukti4 from "../assets/achievements/yokti/yukti4.jpeg";

const achievements = [
  {
    title: "Startup Pitch Competition",
    badge: "🥈 2nd Prize",
    place: "Sanjivani College of Engineering, Kopargaon",

    description:
      "Secured 2nd Prize in the Startup Pitch Competition held at Sanjivani College of Engineering, Kopargaon. Our team presented an innovative project, demonstrating technical expertise, teamwork, business strategy, and presentation skills before the judging panel.",

    images: [pitch1, pitch2, pitch3, pitch4],
  },

  {
    title: "IoT Project Competition",
    badge: "🥈 2nd Prize",
    place: "Organized by CSI Committee",

    description:
      "Won 2nd Prize in the College-Level IoT Project Competition organized by the CSI Committee for developing HydroLeak, an ESP32-based Smart Water Leakage Detection System focused on real-time monitoring and smart alerts.",

    images: [iot1, iot2, iot3, iot4],
  },

  {
    title: "Design Thinking Workshop & YUKTI Innovation Repository",
    badge: "🏆 Top 5 Team",
    place: "Ministry of Education, Government of India",

    description:
      "Our HydroLeak project was selected among the Top 5 Teams during the Design Thinking, Critical Thinking & Innovation Design Workshop. Following this achievement, the project was successfully submitted to the YUKTI Innovation Repository, an initiative of the Ministry of Education promoting innovation and entrepreneurship.",

    images: [yukti1, yukti2, yukti3, yukti4],
  },
];

export default function Achievements() {
  return (
    <section className="achievements" id="achievements">

      <motion.div
        className="achievement-heading"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: .8 }}
      >
        <h2>
          Achievements <span>& Recognition</span>
        </h2>

        <p>
          Competitions, awards and milestones that highlight my
          journey in innovation, teamwork and technology.
        </p>
      </motion.div>

      <div className="achievement-container">

        {achievements.map((item, index) => (

          <motion.div
            className="achievement-card"
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: .7,
              delay: index * .2
            }}
          >

            <ImageCarousel images={item.images} />

            <div className="achievement-content">

              <span className="badge">
                {item.badge}
              </span>

              <h3>{item.title}</h3>

              <h4>{item.place}</h4>

              <p>{item.description}</p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}