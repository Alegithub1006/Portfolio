import "../styles/About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container-img">
        <img src="/profile.webp" alt="profile-photo" />
      </div>
      <aside>
        <div className="about-title">
          <div className="line"></div>
          <h2>about me</h2>
          <div className="line"></div>
        </div>
        <div className="about-description">
          <h3>Who I Am</h3>
          <p>
            I am Alejandro Gonzalez Perez, a front-end developer from Havana,
            Cuba, available for full-time remote work. I consider myself a
            creative, dedicated professional with strong teamwork skills,
            committed to daily self-learning and continuous growth. Although I
            am at the early stages of my career, my goal is to become a Senior
            Front-End Developer and Software Architect, contributing to
            large-scale projects and delivering innovative solutions in
            front-end architecture. I am passionate about enhancing user
            experience UX and interface design UI, while expanding my knowledge
            into backend development with Node.js to gain a more comprehensive
            perspective of web development. My vision is to collaborate with
            major companies and international teams, creating high-quality
            digital products and sharing knowledge through resources that
            inspire other developers.
          </p>
        </div>
        <div className="box">
          <div className="about-box">
            <span>1+</span>
            <p>time exp</p>
          </div>
          <div className="about-box">
            <span>3+</span>
            <p>project</p>
          </div>
        </div>
      </aside>
    </section>
  );
}
