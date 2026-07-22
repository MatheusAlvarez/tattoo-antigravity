import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../common/Button/Button';
import { Badge } from '../../common/Badge/Badge';
import './BookingCTA.css';

export function BookingCTA() {
  return (
    <section className="booking-cta-section section-gap">
      <div className="container">
        <div className="booking-cta-banner glass-panel">
          <div className="booking-cta-content">
            <Badge text="AGENDAMENTO RESTRITO & PRIVADO" variant="crimson" />
            
            <h2 className="booking-cta-title headline-lg">
              Pronto para imortalizar sua visão em pele?
            </h2>

            <p className="booking-cta-desc body-lg">
              Nossa agenda opera com vagas limitadas para garantir o tempo e a imersão total
              que cada projeto autoral exige.
            </p>

            <div className="booking-cta-actions">
              <Link to="/agendamento">
                <Button variant="primary" size="lg">
                  Iniciar Solicitação de Orçamento
                </Button>
              </Link>
              <Link to="/contato">
                <Button variant="ghost" size="lg">
                  Falar com Concierge
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
