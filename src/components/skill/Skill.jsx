import { SkillContainer } from "./components/SkillContainer";
import { Subtitle } from "../Subtitle";
import "./styles/Skill.css";

export default function Skill() {
  return (
    <section id="skills" className="container-skill">
      <Subtitle classname="skill-subtitle ">SKILLS</Subtitle>
      <SkillContainer />
    </section>
  );
}
