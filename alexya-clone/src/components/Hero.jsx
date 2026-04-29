import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb gradient-orb-1"></div>
        <div className="gradient-orb gradient-orb-2"></div>
        <div className="gradient-orb gradient-orb-3"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-badge">
          ✨ Nouvelle version 2.0 disponible
        </div>
        
        <h1 className="hero-title">
          Créez du contenu exceptionnel avec l'
          <span className="gradient-text">Intelligence Artificielle</span>
        </h1>
        
        <p className="hero-description">
          Alexya vous aide à générer du contenu visuel et textuel de haute qualité 
          en quelques secondes. Boostez votre productivité et libérez votre créativité.
        </p>
        
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg">
            Commencer gratuitement
            <span className="btn-arrow">→</span>
          </button>
          <button className="btn btn-ghost btn-lg">
            Voir la démo
          </button>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">+2M</span>
            <span className="stat-label">Contenus générés</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">+10K</span>
            <span className="stat-label">Créateurs actifs</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">99.9%</span>
            <span className="stat-label">Satisfaction</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
