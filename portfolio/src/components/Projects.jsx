import { useState } from 'react';
import data from '../data/data.json';
import './Projects.css';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const SmallGithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const SmallExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Projects() {
  const { projects } = data;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="work" className="projects-section">
      <h2 className="section-heading">
        <span className="section-num">03.</span> Some Things I've Built
      </h2>

      <div className="featured-projects">
        {featured.map((project, i) => (
          <div key={project.id} className={`featured-project${i % 2 !== 0 ? ' reverse' : ''}`}>
            <div className="fp-img-wrapper">
              <div className="fp-img-placeholder">
                <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="250" fill="var(--light-navy)" />
                  <rect x="20" y="20" width="360" height="20" rx="4" fill="var(--green)" opacity="0.3" />
                  <rect x="20" y="55" width="280" height="12" rx="3" fill="var(--slate)" opacity="0.3" />
                  <rect x="20" y="75" width="320" height="12" rx="3" fill="var(--slate)" opacity="0.3" />
                  <rect x="20" y="95" width="240" height="12" rx="3" fill="var(--slate)" opacity="0.3" />
                  <rect x="20" y="130" width="360" height="80" rx="6" fill="var(--navy)" opacity="0.5" />
                  <text x="200" y="178" textAnchor="middle" fill="var(--green)" fontSize="16" fontFamily="monospace">{project.title}</text>
                </svg>
              </div>
            </div>

            <div className="fp-content">
              <p className="fp-label">Featured Project</p>
              <h3 className="fp-title">{project.title}</h3>
              <div className="fp-desc-box">
                <p>{project.description}</p>
              </div>
              <ul className="fp-tech">
                {project.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="fp-links">
                <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GithubIcon />
                </a>
                <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live">
                  <ExternalLinkIcon />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="other-heading">Other Noteworthy Projects</h3>

      <div className={`other-projects${showAll ? ' show-all' : ''}`}>
        {others.map((project) => (
          <div key={project.id} className="other-project-card">
            <div className="op-top">
              <FolderIcon />
              <div className="op-links">
                <a href={project.github} target="_blank" rel="noreferrer"><SmallGithubIcon /></a>
                <a href={project.live} target="_blank" rel="noreferrer"><SmallExternalLinkIcon /></a>
              </div>
            </div>
            <h4 className="op-title">{project.title}</h4>
            <p className="op-desc">{project.description}</p>
            <ul className="op-tech">
              {project.technologies.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="show-more-wrapper">
        <button className="show-more-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Show Less' : 'Show More'}
        </button>
      </div>
    </section>
  );
}
