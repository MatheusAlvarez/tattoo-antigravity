import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../common/Button/Button';
import { Badge } from '../../common/Badge/Badge';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <Badge text="ESTÚDIO AUTORAL & GALERIA DE ARTE" variant="gold" />
          
          <h1 className="hero-title display-lg">
            A Efêmera Arte da <span className="hero-title--highlight">Permanência</span>
          </h1>

          <p className="hero-description body-lg">
            Fusão entre precisão estética, rituais exclusivos e alta expressão de vanguarda.
            Cada obra é desenhada para ser única, gravando no corpo a identidade da sua alma.
          </p>

          <div className="hero-actions">
            <Link to="/agendamento">
              <Button variant="primary" size="lg">
                Agendar Sessão Exclusiva
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="secondary" size="lg">
                Explorar Portfólio
              </Button>
            </Link>
          </div>

          <div className="hero-stats">
            <div className="hero-stat-item">
              <span className="hero-stat-num">100%</span>
              <span className="hero-stat-label label-caps">Projetos Autorais</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat-item">
              <span className="hero-stat-num">12+</span>
              <span className="hero-stat-label label-caps">Anos de Maestria</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat-item">
              <span className="hero-stat-num">1/1</span>
              <span className="hero-stat-label label-caps">Desenhos Exclusivos</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper glass-panel">
            <img
              src="https://images.unsplash.com/photo-1598371839696-5c5bb00bd472?q=80&w=1200&auto=format&fit=crop"
              alt="Ink & Soul Studio Fine Tattoo Art"
              className="hero-image"
            />
            <div className="hero-image-overlay" />
            <div className="hero-badge-floating glass-panel">
              <span className="label-caps">SÃO PAULO • BRASIL</span>
              <span className="hero-floating-sub body-md">Atendimento Privado</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
