import data from '../data/data.json';
import './About.css';

export default function About() {
  const { about } = data;

  return (
    <section id="about" className="about-section">
      <h2 className="section-heading">
        <span className="section-num">01.</span> About Me
      </h2>

      <div className="about-inner">
        <div className="about-text">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <ul className="skills-list">
            {about.skills.map((skill) => (
              <li key={skill}>
                <span className="skill-arrow">▹</span> {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="about-img-wrapper">
          <div className="about-img-box">
            <div className="about-img-placeholder">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="80" r="45" fill="var(--green)" opacity="0.3" />
                <ellipse cx="100" cy="170" rx="65" ry="40" fill="var(--green)" opacity="0.3" />
                <circle cx="100" cy="80" r="40" fill="none" stroke="var(--green)" strokeWidth="2" />
                <text x="100" y="87" textAnchor="middle" fill="var(--green)" fontSize="28" fontWeight="bold">AM</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
