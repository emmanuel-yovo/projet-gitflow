import React from 'react';
import { workflowSteps } from '../data/content';
import './Workflow.css';

const Workflow = () => {
  return (
    <section className="workflow">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Comment ça <span className="gradient-text">marche</span>
          </h2>
          <p className="section-subtitle">
            Créez du contenu en 4 étapes simples
          </p>
        </div>
        
        <div className="workflow-timeline">
          {workflowSteps.map((step, index) => (
            <div key={step.step} className="workflow-item">
              <div className="workflow-step-number">{step.step}</div>
              <div className="workflow-content">
                <h3 className="workflow-title">{step.title}</h3>
                <p className="workflow-description">{step.description}</p>
              </div>
              {index < workflowSteps.length - 1 && (
                <div className="workflow-connector"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;
