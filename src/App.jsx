import { useEffect } from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Project from "./components/Project";
import Skills from "./components/Skills";

function App() {
  useEffect(() => {
    const onPageHide = (event) => {
      if (event.persisted) {
        console.log("La página se está guardando en bfcache");
      }
    };

    const onPageShow = (event) => {
      if (event.persisted) {
        console.log("La página vino desde bfcache");
      }
    };

    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return (
    <>
      <NavBar />
      <Header />
      <About />
      <Skills />
      <Project />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
