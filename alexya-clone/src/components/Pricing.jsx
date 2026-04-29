import React from 'react';
import { pricingPlans } from '../data/content';
import './Pricing.css';

const Pricing = () => {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Tarifs <span className="gradient-text">simples</span>
          </h2>
          <p className="section-subtitle">
            Choisissez le plan qui correspond à vos besoins
          </p>
        </div>
        
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && (
                <div className="popular-badge">Populaire</div>
              )}
              
              <div className="pricing-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
              </div>
              
              <div className="pricing-price">
                <span className="price-currency">{plan.price !== 'Sur mesure' && '€'}</span>
                <span className="price-value">{plan.price}</span>
                {plan.period && <span className="price-period">/{plan.period}</span>}
              </div>
              
              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-ghost'} btn-block`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
