import { skills } from "../utils/skills.json";
import "../styles/Skills.css";
export default function Skills() {
  return (
    <main className="skills">
      <header id="skill" className="skill-header">
        <h2>
          Tecnical <span>Skills</span>
        </h2>

        <div className="line"></div>
      </header>

      <section className="skill-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-box">
            <img src={skill.src} alt={skill.alt} />
          </div>
        ))}
      </section>
    </main>
  );
}
