import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../common/Button/Button';
import './Hero.css';

export function Hero() {
  return (
    <section className="stitch-hero">
      <div className="stitch-hero-bg">
        <img
          src="https://images.unsplash.com/photo-1598371839696-5c5bb00bd472?q=80&w=1600&auto=format&fit=crop"
          alt="Ephemeral Tattoo Art"
          className="stitch-hero-img"
        />
        <div className="stitch-hero-overlay" />
      </div>

      <div className="container stitch-hero-container">
        <h1 className="stitch-hero-title display-lg">
          A ARTE QUE DEFINE VOCÊ.
        </h1>
        
        <p className="stitch-hero-desc body-lg">
          Tatuagens autorais e exclusivas em um ambiente premium desenhado para a sua expressão máxima.
        </p>

        <div className="stitch-hero-actions">
          <Link to="/agendamento">
            <Button variant="primary" size="lg">
              Agendar Agora
            </Button>
          </Link>
          <a href="#galeria">
            <Button variant="secondary" size="lg">
              Ver Galeria
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
