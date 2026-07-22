import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../../common/Button/Button';
import './Navbar.css';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Início' },
    { path: '/processo-criativo', label: 'Processo Criativo' },
    { path: '/portfolio', label: 'Portfólio' },
    { path: '/sobre', label: 'Sobre o Estúdio' },
    { path: '/blog', label: 'Blog' },
    { path: '/contato', label: 'Contato' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar-header glass-panel">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="navbar-brand__soul">INK & SOUL</span>
          <span className="navbar-brand__sub">STUDIO</span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className={`navbar-toggle ${isOpen ? 'navbar-toggle--open' : ''}`}
          onClick={toggleMenu}
          aria-label="Alternar menu de navegação"
        >
          <span className="navbar-toggle__bar" />
          <span className="navbar-toggle__bar" />
          <span className="navbar-toggle__bar" />
        </button>

        {/* Navigation Menu */}
        <nav className={`navbar-nav ${isOpen ? 'navbar-nav--active' : ''}`}>
          <ul className="navbar-list">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.path} className="navbar-item">
                  <Link
                    to={link.path}
                    className={`navbar-link ${isActive ? 'navbar-link--active' : ''}`}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="navbar-cta">
            <Link to="/agendamento" onClick={closeMenu}>
              <Button variant="primary" size="sm">
                Agendar Sessão
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
