import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-icon">✨</span>
          <span className="logo-text">Alexya</span>
        </div>
        
        <nav className="nav">
          <a href="#features">Fonctionnalités</a>
          <a href="#use-cases">Cas d'usage</a>
          <a href="#pricing">Tarifs</a>
          <a href="#faq">FAQ</a>
        </nav>
        
        <div className="header-actions">
          <button className="btn btn-ghost">Connexion</button>
          <button className="btn btn-primary">Essayer gratuitement</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
