import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import Terminal from '../Terminal/Terminal';
import MagneticButton from '../ui/MagneticButton';
import { useScheduleModal } from '../../context/ScheduleModalContext';
import './Hero.css';

const Hero = () => {
  const { openScheduleModal } = useScheduleModal();

  return (
    <section id="home" className="hero-section">
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="eyebrow">WE ARE</div>
          <h1 className="hero-title text-5xl md:text-7xl font-extrabold text-gradient-accent mb-4 tracking-tight">NEXWE SOLUTIONS</h1>
          <h2 className="hero-subtitle">SOFTWARE DEVELOPMENT AGENCY</h2>

          <p className="hero-description">
            We build modern, scalable web applications using React, Python, Django, REST APIs and SQL databases.
          </p>

          <div className="hero-actions">
            <MagneticButton>
              <Link to="/projects" className="btn btn-primary">View Projects</Link>
            </MagneticButton>
            <MagneticButton>
              <button onClick={openScheduleModal} className="btn btn-secondary cursor-pointer">
                Schedule Call
              </button>
            </MagneticButton>
          </div>

          <div className="hero-social">
            <a href="mailto:nexwesolutions@gmail.com" aria-label="Email Me">
              <Mail size={24} />
            </a>
          </div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
