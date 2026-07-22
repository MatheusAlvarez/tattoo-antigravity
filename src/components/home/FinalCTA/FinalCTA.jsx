import React, { useState } from 'react';
import { Button } from '../../common/Button/Button';
import './FinalCTA.css';

export function FinalCTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="final-cta-section" id="agendar">
      <div className="container final-cta-container">
        <h2 className="headline-lg final-cta-title">
          O Próximo Passo da sua História.
        </h2>
        <p className="body-lg final-cta-desc">
          Consultas limitadas. Garanta seu espaço para criar algo verdadeiramente permanente.
        </p>

        {submitted ? (
          <div className="final-cta-success glass-panel">
            <span className="label-caps" style={{ color: 'var(--color-secondary)' }}>
              SOLICITAÇÃO RECEBIDA
            </span>
            <p className="body-md" style={{ marginTop: '8px' }}>
              Entraremos em contato via e-mail com as instruções do agendamento autoral.
            </p>
          </div>
        ) : (
          <form className="final-cta-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Seu E-mail"
              className="final-cta-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" variant="primary" size="lg" className="final-cta-btn">
              Iniciar Consulta
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
