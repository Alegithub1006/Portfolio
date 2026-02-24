import "../styles/Projects.css";
import { projects } from "../utils/projects.json";
import { Arrow } from "./Icons";

export default function Project() {
  return (
    <section id="project" className="project-container">
      <header className="project-header-container">
        <div className="project-header">
          <h2>
            Feactured <span>Projects</span>
          </h2>
          <p>A selection of my recent work</p>
        </div>
        {/* <a className="project-link">
          view all project <Arrow />
        </a> */}
      </header>
      <aside className="projects">
        {projects.map((p, index) => (
          <section className="project-box" key={index}>
            <div className="project-box-img">
              <img src={p.imageUrl} alt={p.title} />
            </div>
            <div className="project-box-description">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="skills-list">
                {p.stack.map((stack) => (
                  <ul key={stack} className="project-box-list-stack">
                    <li>{stack}</li>
                  </ul>
                ))}
              </div>
            </div>
            <div className="skills-buttons">
              <button className="demo-button">Demo</button>
              <button className="github-button">Github</button>
            </div>
          </section>
        ))}
      </aside>

      {/* <button className="project-button">
        see all project
        <Arrow />
      </button> */}
    </section>
  );
}
