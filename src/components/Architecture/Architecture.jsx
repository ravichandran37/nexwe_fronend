import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ArchitectureLines } from '@/components/ui/icons';
import './Architecture.css';

const Architecture = () => {
  const [ref, isRevealed] = useScrollReveal();

  return (
    <section className="architecture-section">
      <div className="container" ref={ref}>
        <div className="eyebrow text-center">ARCHITECTURE</div>
        <h2 className="section-title text-center mb-5">Full Stack Architecture</h2>
        
        <div className="arch-diagram">
          <ArchitectureLines isRevealed={isRevealed} />

          <div className="arch-node root-node">
            <div className="glass-card text-center">
              <h3>FULL STACK</h3>
            </div>
          </div>
          
          <div className="arch-branches">
            <div className="arch-node">
              <div className="glass-card text-center">
                <h3>FRONTEND</h3>
                <p className="mono text-muted mt-2 text-sm">React, JS, HTML, CSS</p>
              </div>
            </div>
            <div className="arch-node">
              <div className="glass-card text-center">
                <h3>BACKEND</h3>
                <p className="mono text-muted mt-2 text-sm">Python, Django, Flask, REST API</p>
              </div>
            </div>
            <div className="arch-node">
              <div className="glass-card text-center">
                <h3>DATABASE</h3>
                <p className="mono text-muted mt-2 text-sm">MySQL, SQLite</p>
              </div>
            </div>
          </div>

          <div className="arch-node converge-node">
            <div className="glass-card text-center">
              <h3>TOOLS</h3>
              <p className="mono text-muted mt-2 text-sm">Git, GitHub</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
