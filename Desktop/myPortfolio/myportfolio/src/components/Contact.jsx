// src/components/Contact.jsx
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-head">
        <h2>Let’s build something users love</h2>
        <p className="section-sub">Share your goal — I’ll reply with one idea and a timeline.</p>
      </div>
      <motion.form
        className="contact"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onSubmit={(e) => e.preventDefault()}
      >
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="What are you building?" rows="5" required />
        <div className="contact-actions">
          <a href="mailto:matthewotusajo@gmail.com,simi.otus04@gmail.com" className="btn primary">Email me</a>
          <a href="https://www.linkedin.com/in/" className="btn ghost" target="_blank" rel="noreferrer">
            Connect on LinkedIn
          </a>
        </div>
      </motion.form>
    </section>
  );
}
