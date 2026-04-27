import { useEffect, useState } from 'react';
import data from '../data/data.json';
import './Hero.css';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const { personal } = data;

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className={`hero-section${visible ? ' visible' : ''}`}>
      <p className="hero-greeting">Hi, my name is</p>
      <h1 className="hero-name">{personal.name}.</h1>
      <h2 className="hero-tagline">I build things for the web.</h2>
      <p className="hero-desc">
        I'm a full-stack developer specializing in building (and occasionally designing) exceptional
        digital experiences. Currently, I'm focused on building accessible, human-centered products.
      </p>
      <a href="#contact" className="hero-cta" onClick={handleContact}>
        Check out my work!
      </a>

      <button className="hero-scroll-btn" onClick={scrollDown} aria-label="Scroll down">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </section>
  );
}
