import React from 'react';
import { features } from '../data/content';
import './Features.css';

const Features = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Fonctionnalités <span className="gradient-text">puissantes</span>
          </h2>
          <p className="section-subtitle">
            Découvrez tous les outils dont vous avez besoin pour créer du contenu exceptionnel
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
