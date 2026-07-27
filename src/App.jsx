import BackgroundVideo from "./components/BackgroundVideo";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <BackgroundVideo />

      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
    </>
  );
}

export default App;