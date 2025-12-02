// src/components/Hero.jsx
import { motion } from 'framer-motion';

const float = {
  initial: { y: 0 },
  animate: { y: [-6, 6, -6], transition: { repeat: Infinity, duration: 6, ease: 'easeInOut' } },
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className="hero-orbs"
        variants={float}
        initial="initial"
        animate="animate"
      />
      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Interfaces that feel personal — and ship fast.
        </motion.h1>
        <motion.p
          className="hero-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          Lagos raised. I build React experiences that make users pause, understand, and act.
        </motion.p>
        <motion.div
          className="hero-cta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          <a href="#projects" className="btn primary">See projects</a>
          <a href="#contact" className="btn ghost">Hire me</a>
        </motion.div>
      </div>
    </section>
  );
}
