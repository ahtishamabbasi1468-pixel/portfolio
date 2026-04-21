import { portfolioData } from '../data/portfolioData.js';

const Skills = () => {
  const { skills } = portfolioData;
  return (
    <section id="skills" className="section skills">
      <h2 className="section-title">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-card">
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <div className="skill-bar">
              <div className="skill-progress" style={{width: `${skill.level}%`}}></div>
            </div>
            <span>{skill.level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

