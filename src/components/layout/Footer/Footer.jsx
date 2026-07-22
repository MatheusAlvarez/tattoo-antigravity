import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span className="footer-brand__soul">INK & SOUL</span>
              <span className="footer-brand__sub">STUDIO</span>
            </Link>
            <p className="footer-tagline body-md">
              Arte permanente de vanguarda. Fusão entre precisão estética, rituais autorais e alta expressão artística.
            </p>
            <span className="label-caps footer-location">São Paulo • Brasil</span>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-title label-caps">Navegação</h4>
            <ul className="footer-links">
              <li><Link to="/">Início</Link></li>
              <li><Link to="/processo-criativo">Processo Criativo</Link></li>
              <li><Link to="/portfolio">Portfólio Autorias</Link></li>
              <li><Link to="/sobre">Sobre o Estúdio</Link></li>
              <li><Link to="/blog">Blog & Conceitos</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>

          {/* Studio Hours & Booking */}
          <div className="footer-info-col">
            <h4 className="footer-title label-caps">Atendimento</h4>
            <p className="body-md">Terça a Sábado: 11h às 20h</p>
            <p className="body-md">Atendimento sob agendamento prévio</p>
            <div className="footer-cta-box">
              <Link to="/agendamento" className="footer-cta-link label-caps">
                Solicitar Orçamento Autorizado →
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright body-md">
            © {new Date().getFullYear()} Ink & Soul Studio. Todos os direitos reservados.
          </p>
          <div className="footer-legal">
            <span className="body-md">Privacidade & Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
