import About from "../components/about/About";
import Contact from "../components/contact/Contact";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import Projects from "../components/projects/Projects";
import Skill from "../components/skill/Skill";
import "../styles/Home.css";

export default function Home() {
  return (
    <main id="container" className="layout-container">
      <Header />

      <About />

      {/* <ExperienceTime /> */}

      <Skill />

      {/* <Projects /> */}

      <Contact />
      <Footer />
    </main>
  );
}
