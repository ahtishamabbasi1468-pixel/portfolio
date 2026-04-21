import { portfolioData } from '../data/portfolioData.js';

const Hero = () => {
  const { title, about } = portfolioData;
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-titles">
          <h1 className="hero-title">Ahtisham Razzaq</h1>
          <h2 className="hero-subtitle">{title}</h2>
        </div>
        <p className="hero-desc">{about}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-image">
        <div className="profile-circle">
          <img src="/src/assets/me.jpeg" alt="Ahtisham Razzaq" className="profile-img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

