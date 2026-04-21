import { portfolioData } from '../data/portfolioData.js';

const Contact = () => {
  const { contact } = portfolioData;
  return (
    <section id="contact" className="section contact">
      <h2 className="section-title">Contact Me</h2>
      <div className="contact-content">
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
        <div className="contact-links">
          <h3>Get In Touch</h3>
          <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <div className="social-links">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={contact.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

