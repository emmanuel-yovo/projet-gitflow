import React, { useState } from 'react';
import { useCases } from '../data/content';
import './UseCases.css';

const UseCases = () => {
  const [activeCase, setActiveCase] = useState(useCases[0]);

  return (
    <section id="use-cases" className="use-cases">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Cas d'<span className="gradient-text">usage</span>
          </h2>
          <p className="section-subtitle">
            Découvrez comment Alexya transforme votre workflow de création
          </p>
        </div>
        
        <div className="use-cases-content">
          <div className="use-cases-tabs">
            {useCases.map((useCase) => (
              <button
                key={useCase.id}
                className={`use-case-tab ${activeCase.id === useCase.id ? 'active' : ''}`}
                onClick={() => setActiveCase(useCase)}
              >
                <span className="tab-icon">🎯</span>
                <span className="tab-title">{useCase.title}</span>
              </button>
            ))}
          </div>
          
          <div className="use-case-display">
            <div className="use-case-image">
              <img src={activeCase.image} alt={activeCase.title} />
              <div className="image-overlay"></div>
            </div>
            <div className="use-case-info">
              <h3 className="use-case-title">{activeCase.title}</h3>
              <p className="use-case-description">{activeCase.description}</p>
              <button className="btn btn-primary">
                Explorer ce cas
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
