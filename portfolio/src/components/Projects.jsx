import data from '../data/data.json';
import './Projects.css';

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="proj-icon" aria-hidden="true">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
  </svg>
);

const ForkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" />
    <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" /><path d="M12 12v3" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

export default function Projects() {
  const { repositories, pinnedProjects } = data;

  return (
    <section id="work" className="projects-section">
      <h2 className="section-heading">
        <span className="section-num">04.</span> Some Things I've Built
      </h2>

      <div className="proj-layout">

        {/* LEFT — Repo list */}
        <div className="proj-repos-col">
          <div className="proj-repos-panel">
            <div className="proj-repos-header">
              <div className="proj-repos-title">
                <BookIcon />
                <span>Repositories</span>
              </div>
              <span className="proj-repos-count">{repositories.length}</span>
            </div>
            <div className="proj-repos-list">
              {repositories.map((repo) => (
                <a key={repo.id} href={repo.href} target="_blank" rel="noopener noreferrer" className="proj-repo-item">
                  <div className="proj-repo-top">
                    <span className="proj-repo-name">{repo.name}</span>
                    <span className="proj-repo-badge">Public</span>
                  </div>
                  <div className="proj-repo-meta">
                    {repo.language && (
                      <div className="proj-repo-lang">
                        <span className="proj-repo-dot" style={{ backgroundColor: repo.langColor }} />
                        <span>{repo.language}</span>
                      </div>
                    )}
                    <span className="proj-repo-updated">Updated {repo.updated}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Pinned cards */}
        <div className="proj-pinned-col">
          <div className="proj-pinned-header">
            <span className="proj-pinned-label">Pinned Projects</span>
            <div className="proj-pinned-line" />
          </div>
          <div className="proj-pinned-grid">
            {pinnedProjects.map((project) => (
              <div key={project.id} className="proj-card">
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="proj-card-overlay" aria-label={`View ${project.title}`} />
                <div className="proj-card-body">
                  <div className="proj-card-title-row">
                    <BookIcon />
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="proj-card-name">
                      {project.title}
                    </a>
                    <span className="proj-repo-badge">Public</span>
                  </div>
                  <p className="proj-card-desc">{project.description}</p>
                  <div className="proj-card-tags">
                    {project.technologies.map((t) => (
                      <span key={t} className="proj-card-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="proj-card-footer">
                  <div className="proj-card-lang">
                    <span className="proj-repo-dot" style={{ backgroundColor: project.langColor }} />
                    <span>{project.language}</span>
                  </div>
                  <div className="proj-card-stat">
                    <StarIcon />
                    <span>{project.stars}</span>
                  </div>
                  <div className="proj-card-stat">
                    <ForkIcon />
                    <span>{project.forks}</span>
                  </div>
                  <div className="proj-card-demo-link">
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="proj-demo-btn">
                      <span>Demo</span>
                      <ExternalLinkIcon />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
