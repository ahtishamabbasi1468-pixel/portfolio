import { portfolioData } from '../data/portfolioData.js';

const Header = () => {
  const { name, title } = portfolioData;
  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">
          <h2>{name.split(' ')[0]}</h2>
        </div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;

