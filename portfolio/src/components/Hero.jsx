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
    </section>
  );
}
