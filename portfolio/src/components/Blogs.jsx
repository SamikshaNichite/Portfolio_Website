import data from '../data/data.json';
import './Blogs.css';

const ExternalLinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export default function Blogs() {
  const { blogs } = data;

  return (
    <section id="blogs" className="blogs-section">
      <h2 className="section-heading">
        <span className="section-num">05.</span> Blog Posts
      </h2>

      <div className="blogs-grid">
        {blogs.map(({ id, title, excerpt, date, readTime, tags, link }) => (
          <a key={id} href={link} target="_blank" rel="noreferrer" className="blog-card">
            <div className="blog-card__top">
              <div className="blog-card__meta">
                <span className="blog-card__date">{date}</span>
                <span className="blog-card__dot">·</span>
                <span className="blog-card__read">{readTime}</span>
              </div>
              <ExternalLinkIcon />
            </div>
            <h3 className="blog-card__title">{title}</h3>
            <p className="blog-card__excerpt">{excerpt}</p>
            <ul className="blog-card__tags">
              {tags.map((tag) => (
                <li key={tag} className="blog-card__tag">{tag}</li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </section>
  );
}
