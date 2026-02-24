import "../styles/Header.css";
import { Arrow } from "./Icons.jsx";

export default function Header() {
  return (
    <header className="header">
      <p className="header-text-decoration">
        <span></span>
        available for hire
      </p>
      <h1>
        Hi, I'm a Frontend <span>Developer</span>
      </h1>
      <p className="header-description">
        I build immersive web experiences with clean code, modern design
        principles, and a focus on performance. Turning complex problems into
        simple, beautiful interfaces.
      </p>
      <section className="header-button-box">
        <a href="#project" className="header-button">
          View my work
          <Arrow />
        </a>
        <a href="#contact" className="header-contact-button">
          Contact me
        </a>
      </section>
    </header>
  );
}
