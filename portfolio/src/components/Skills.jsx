import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import data from '../data/data.json';
import './Skills.css';

function makeTextSprite(text) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 80;
  const ctx = c.getContext('2d');

  // Pill background
  const w = c.width, h = c.height, r = h / 2;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(w - r, 0);
  ctx.arcTo(w, 0, w, h, r);
  ctx.lineTo(w, h);
  ctx.arcTo(w, h, 0, h, r);
  ctx.lineTo(r, h);
  ctx.arcTo(0, h, 0, 0, r);
  ctx.lineTo(0, 0);
  ctx.arcTo(0, 0, w, 0, r);
  ctx.closePath();
  ctx.fillStyle = 'rgba(17, 34, 64, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(100, 255, 218, 0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Text
  ctx.fillStyle = '#64ffda';
  ctx.font = 'bold 28px "SF Mono", "Fira Code", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2);

  const texture = new THREE.CanvasTexture(c);
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.6, 0.4, 1);
  return sprite;
}

export default function Skills() {
  const { skillCategories } = data;
  const wrapperRef = useRef(null);
  const rendererRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const W = wrapper.clientWidth;
    const H = 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = `${H}px`;
    wrapper.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Group to rotate
    const group = new THREE.Group();
    scene.add(group);

    // Ambient glow particles
    const particleGeo = new THREE.BufferGeometry();
    const pCount = 200;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3]     = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0x233554, size: 0.05 });
    scene.add(new THREE.Points(particleGeo, particleMat));

    // Skill nodes on sphere
    const allSkills = skillCategories.flatMap(c => c.items);
    const R = 3;

    allSkills.forEach((skill, i) => {
      const phi   = Math.acos(-1 + (2 * i) / allSkills.length);
      const theta = Math.sqrt(allSkills.length * Math.PI) * phi;
      const x = R * Math.sin(phi) * Math.cos(theta);
      const y = R * Math.sin(phi) * Math.sin(theta);
      const z = R * Math.cos(phi);

      // Dot
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x64ffda })
      );
      dot.position.set(x, y, z);
      group.add(dot);

      // Label sprite
      const sprite = makeTextSprite(skill);
      sprite.position.set(x, y, z);
      group.add(sprite);
    });

    // Wireframe sphere outline
    const wireGeo = new THREE.SphereGeometry(R, 24, 24);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x233554,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    group.add(new THREE.Mesh(wireGeo, wireMat));

    // Mouse tracking
    let targetX = 0, targetY = 0;
    const onMouseMove = (e) => {
      targetX =  (e.clientX / window.innerWidth  - 0.5) * 0.8;
      targetY = -(e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Animate
    const clock = new THREE.Clock();
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.15 + targetX;
      group.rotation.x = targetY * 0.5;
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const ro = new ResizeObserver(() => {
      const nW = wrapper.clientWidth;
      camera.aspect = nW / H;
      camera.updateProjectionMatrix();
      renderer.setSize(nW, H);
    });
    ro.observe(wrapper);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      ro.disconnect();
      renderer.dispose();
      if (wrapper.contains(renderer.domElement)) {
        wrapper.removeChild(renderer.domElement);
      }
    };
  }, [skillCategories]);

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-heading">
        <span className="section-num">02.</span> Skills &amp; Technologies
      </h2>

      <div ref={wrapperRef} className="skills-canvas-wrapper" />

      <div className="skills-grid">
        {skillCategories.map(({ category, items }) => (
          <div key={category} className="skills-card">
            <h3 className="skills-card__title">{category}</h3>
            <ul className="skills-card__list">
              {items.map((item) => (
                <li key={item} className="skills-card__item">
                  <span className="skills-card__arrow">▹</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
