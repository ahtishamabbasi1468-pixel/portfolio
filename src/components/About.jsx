import { portfolioData } from '../data/portfolioData.js';

const About = () => {
  const { about } = portfolioData;
  return (
    <section id="about" className="section about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <p>{about}</p>
        <ul className="about-stats">
          <li><span>10+</span> Projects Completed</li>
          <li><span>5</span> Months Experience</li>
          <li><span>90%</span> Client Satisfaction</li>
        </ul>
      </div>
    </section>
  );
};

export default About;

