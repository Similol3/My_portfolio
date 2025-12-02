// src/components/About.jsx
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-head">
        <h2>Why I build</h2>
        <p className="section-sub">Real users. Real constraints. Real outcomes.</p>
      </div>
      <div className="grid">
        <motion.div className="card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <h3>Origin</h3>
          <p>
            Replace this with one true story: the first time something you built helped someone in Lagos.
            One detail, one feeling, no buzzwords.
          </p>
        </motion.div>
        <motion.div className="card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <h3>Craft</h3>
          <p>
            React, TypeScript, performance, accessibility. I design for low bandwidth, older devices, and speed.
          </p>
        </motion.div>
        <motion.div className="card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <h3>Values</h3>
          <p>
            Clear communication, weekly updates, and shipping on time. No surprises — just useful software.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
