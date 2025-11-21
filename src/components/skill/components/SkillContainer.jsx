import "../styles/Skill.css";
import { SkillCard } from "./SkillCard";

export const SkillContainer = () => {
  return (
    <div className="conatiner-skill-elements">
      <SkillCard imgAlt={"css-logo"} imgSrc={"./css-logo.webp"} />
      <SkillCard imgAlt={"html-logo"} imgSrc={"./html-logo.webp"} />
      <SkillCard imgAlt={"js-logo"} imgSrc={"./js-logo.webp"} />
      <SkillCard imgAlt={"ts-logo"} imgSrc={"./ts-logo.webp"} />
      <SkillCard imgAlt={"git-logo"} imgSrc={"./git-logo.webp"} />
      <SkillCard imgAlt={"github-logo"} imgSrc={"./github-logo.webp"} />
      <SkillCard imgAlt={"nextjs-logo"} imgSrc={"./nextjs-logo.webp"} />
      <SkillCard imgAlt={"react-logo"} imgSrc={"./react-logo.webp"} />
      <SkillCard imgAlt={"vite-js"} imgSrc={"./vite-js.webp"} />
      <SkillCard imgAlt={"tailwind-logo"} imgSrc={"./tailwind-logo.webp"} />
    </div>
  );
};
