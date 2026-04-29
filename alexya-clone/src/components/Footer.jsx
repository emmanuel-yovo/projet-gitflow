import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">✨</span>
              <span className="logo-text">Alexya</span>
            </div>
            <p className="brand-description">
              Créez du contenu exceptionnel avec l'intelligence artificielle.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4>Produit</h4>
              <a href="#features">Fonctionnalités</a>
              <a href="#pricing">Tarifs</a>
              <a href="#">API</a>
              <a href="#">Documentation</a>
            </div>
            
            <div className="footer-column">
              <h4>Entreprise</h4>
              <a href="#">À propos</a>
              <a href="#">Blog</a>
              <a href="#">Carrières</a>
              <a href="#">Contact</a>
            </div>
            
            <div className="footer-column">
              <h4>Légal</h4>
              <a href="#">Confidentialité</a>
              <a href="#">Conditions</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Alexya. Tous droits réservés.</p>
          <div className="social-links">
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="GitHub">⌘</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
