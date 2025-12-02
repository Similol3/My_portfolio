// src/components/Process.jsx
import { motion } from 'framer-motion';

const steps = [
  { title: 'Listen', text: 'Understand goals, constraints, and users. No assumptions.' },
  { title: 'Design', text: 'Wireframes to micro-interactions. Accessibility first.' },
  { title: 'Build', text: 'Fast, maintainable React. Test on real devices and networks.' },
  { title: 'Ship', text: 'Clear milestones, demos, and documentation. No surprises.' },
];

export default function Process() {
  return (
    <section id="process" className="section alt">
      <div className="section-head">
        <h2>How I work</h2>
        <p className="section-sub">A simple process that respects your time.</p>
      </div>
      <div className="timeline">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            className="timeline-item"
            initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <span className="dot" />
            <div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
