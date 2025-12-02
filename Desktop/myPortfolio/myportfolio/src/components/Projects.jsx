// src/components/Projects.jsx
import { motion } from 'framer-motion';
import { projects } from '../data';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section-head">
        <h2>Selected projects</h2>
        <p className="section-sub">Outcomes you can feel — and measure.</p>
      </div>
      <div className="grid">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="project-thumb" style={{ backgroundImage: `url(${p.image})` }} />
            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tags">
                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <div className="meta">
                <span className="metric">Impact: {p.impact}</span>
                <span className="metric">Role: {p.role}</span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
