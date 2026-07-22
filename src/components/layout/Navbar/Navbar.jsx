import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../../common/Button/Button';
import './Navbar.css';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/sobre', label: 'Studio' },
    { path: '/processo-criativo', label: 'Process' },
    { path: '/blog', label: 'Blog' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="glass-nav">
      <div className="container nav-container">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          EPHEMERAL ART
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`nav-toggle ${isOpen ? 'nav-toggle--open' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span className="nav-toggle__line" />
          <span className="nav-toggle__line" />
          <span className="nav-toggle__line" />
        </button>

        {/* Navigation */}
        <div className={`nav-menu ${isOpen ? 'nav-menu--active' : ''}`}>
          <ul className="nav-links">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="nav-action">
            <Link to="/agendamento" onClick={closeMenu}>
              <Button variant="primary" size="sm">
                Agendar
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
