import "../styles/About.css";
import { motion } from "framer-motion";
import {
FaUserGraduate,
FaLaptopCode,
FaRobot,
FaMapMarkerAlt,
FaProjectDiagram,
FaAward
} from "react-icons/fa";

function About(){

return(

<section className="about" id="about">

<motion.div

initial={{opacity:0,y:80}}

whileInView={{opacity:1,y:0}}

viewport={{once:true}}

transition={{duration:.8}}

>

<p className="about-small">

ABOUT ME

</p>

<h2 className="about-title">

Know <span>Who I Am</span>

</h2>

<div className="about-container">

<div className="about-left">

<h3>

Hello 👋 I'm Darshan Pawar

</h3>

<p>

I am a passionate Artificial Intelligence & Data Science undergraduate with strong interest in Full Stack Development, Machine Learning and Artificial Intelligence.

I enjoy building intelligent web applications, solving real-world problems and continuously learning new technologies.

</p>

<div className="about-info">

<div>

<FaUserGraduate/>

<span>B.Tech AI & DS</span>

</div>

<div>

<FaLaptopCode/>

<span>Full Stack Developer</span>

</div>

<div>

<FaRobot/>

<span>Machine Learning</span>

</div>

<div>

<FaMapMarkerAlt/>

<span>Nashik, Maharashtra</span>

</div>

</div>

</div>

<div className="about-right">

<div className="card">

<h2>6+</h2>

<p>Projects</p>

<FaProjectDiagram/>

</div>

<div className="card">

<h2>9.1</h2>

<p>CGPA</p>

</div>

<div className="card">

<h2>3+</h2>

<p>Hackathons</p>

<FaAward/>

</div>

<div className="card">

<h2>1+</h2>

<p>Experience</p>

</div>

</div>

</div>

</motion.div>

</section>

)

}

export default About;