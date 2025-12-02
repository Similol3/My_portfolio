// src/components/Testimonials.jsx
import { motion } from 'framer-motion';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="section-head">
        <h2>Trusted by people</h2>
        <p className="section-sub">Notes from collaborators and clients.</p>
      </div>
      <div className="grid">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            className="testimonial"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <p className="quote">“{t.quote}”</p>
            <div className="who">
              <img src={t.avatar} alt={t.name} />
              <div>
                <strong>{t.name}</strong>
                <span>{t.title}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
