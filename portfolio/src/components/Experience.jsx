import { useState } from 'react';
import data from '../data/data.json';
import './Experience.css';

export default function Experience() {
  const { experience } = data;
  const [activeTab, setActiveTab] = useState(0);
  const active = experience[activeTab];

  return (
    <section id="experience" className="experience-section">
      <h2 className="section-heading">
        <span className="section-num">02.</span> Where I've Worked
      </h2>

      <div className="exp-inner">
        <div className="exp-tabs">
          {experience.map((exp, i) => (
            <button
              key={exp.id}
              className={`exp-tab${activeTab === i ? ' active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {exp.company}
            </button>
          ))}
        </div>

        <div className="exp-content">
          <h3 className="exp-title">
            {active.title} <span className="exp-company">@ {active.company}</span>
          </h3>
          <p className="exp-period">{active.period}</p>
          <p className="exp-desc">{active.description}</p>
          <ul className="exp-tech">
            {active.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
