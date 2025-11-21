import "../styles/Skill.css";

export const SkillCard = ({ imgSrc, imgAlt }) => {
  return (
    <div className="skill">
      <img className="skill-img" alt={imgAlt} src={imgSrc} />
    </div>
  );
};
