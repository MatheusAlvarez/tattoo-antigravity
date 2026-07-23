import React, { useState } from 'react';
import { Button } from '../../components/common/Button/Button';
import { Badge } from '../../components/common/Badge/Badge';
import './Contato.css';

export function Contato() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Projetos Autorais',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="contato-page container">
      {/* Header */}
      <header className="contato-header">
        <Badge text="ATENDIMENTO & CONCIERGE" variant="gold" />
        <h1 className="display-lg contato-title">Contato & Localização</h1>
        <p className="body-lg contato-desc">
          Entre em contato com nossa equipe para sanar dúvidas, agendar visitas técnicas ao estúdio ou iniciar o diálogo sobre a sua próxima peça autoral.
        </p>
      </header>

      {/* Info Cards Grid */}
      <div className="contato-cards-grid">
        <div className="contato-info-card glass-panel">
          <span className="label-caps contato-card-label">01 / LOCALIZAÇÃO</span>
          <h3 className="headline-md contato-card-title">Estúdio Sanctuary</h3>
          <p className="body-md contato-card-text">
            Alameda Gabriel Monteiro da Silva, 1420<br />
            Jardins • São Paulo - SP
          </p>
          <span className="contato-card-sub label-caps">Atendimento Privado</span>
        </div>

        <div className="contato-info-card glass-panel">
          <span className="label-caps contato-card-label">02 / HORÁRIOS</span>
          <h3 className="headline-md contato-card-title">Funcionamento</h3>
          <p className="body-md contato-card-text">
            Terça a Sábado: 11h00 — 20h00<br />
            Domingos e Segundas: Fechado para Ateliê
          </p>
          <span className="contato-card-sub label-caps">Apenas com Agendamento</span>
        </div>

        <div className="contato-info-card glass-panel">
          <span className="label-caps contato-card-label">03 / CANAIS DIRETO</span>
          <h3 className="headline-md contato-card-title">Concierge</h3>
          <p className="body-md contato-card-text">
            concierge@ephemeralart.com.br<br />
            +55 (11) 99887-6655
          </p>
          <span className="contato-card-sub label-caps">Resposta em até 24h</span>
        </div>
      </div>

      {/* Form & Map Section */}
      <div className="contato-main-grid section-gap">
        <div className="contato-form-container glass-panel">
          <h2 className="headline-md contato-form-title">Envie uma Mensagem</h2>
          <p className="body-md contato-form-desc">
            Preencha os campos abaixo para mensagens gerais ou dúvidas comerciais.
          </p>

          {submitted ? (
            <div className="contato-success-box">
              <Badge text="MENSAGEM ENVIADA COM SUCESSO" variant="gold" />
              <h3 className="headline-md" style={{ marginTop: '16px' }}>Obrigado, {formData.name}!</h3>
              <p className="body-md" style={{ marginTop: '8px', color: 'var(--color-tertiary)' }}>
                Sua mensagem foi recebida pela nossa equipe de concierge. Entraremos em contato no e-mail <strong>{formData.email}</strong> em breve.
              </p>
            </div>
          ) : (
            <form className="contato-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="label-caps">Seu Nome Completo</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex: Mariana Silva"
                  required
                  className="contato-input"
                />
              </div>

              <div className="form-group">
                <label className="label-caps">E-mail para Contato</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seuemail@exemplo.com"
                  required
                  className="contato-input"
                />
              </div>

              <div className="form-group">
                <label className="label-caps">Assunto Principal</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="contato-select"
                >
                  <option value="Projetos Autorais">Dúvidas sobre Projetos Autorais</option>
                  <option value="Informações Gerais">Informações Gerais do Estúdio</option>
                  <option value="Imprensa">Imprensa & Colaborações</option>
                  <option value="Agendamento">Orçamentos & Agendamentos</option>
                </select>
              </div>

              <div className="form-group">
                <label className="label-caps">Sua Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Escreva aqui detalhes da sua dúvida ou mensagem..."
                  rows={5}
                  required
                  className="contato-textarea"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="contato-submit-btn">
                Enviar Mensagem para o Concierge
              </Button>
            </form>
          )}
        </div>

        {/* Studio Location Map / Visual Banner */}
        <div className="contato-map-container glass-panel">
          <div className="contato-map-visual">
            <img
              src="https://images.unsplash.com/photo-1590246814884-57857d4dfe60?q=80&w=1000&auto=format&fit=crop"
              alt="Ephemeral Art Studio Sanctuary"
              className="contato-map-img"
            />
            <div className="contato-map-overlay" />
            <div className="contato-map-badge glass-panel">
              <span className="label-caps" style={{ color: 'var(--color-secondary)' }}>SÃO PAULO • JARDINS</span>
              <h4 className="headline-md" style={{ fontSize: '1.25rem', marginTop: '4px' }}>Visitas Sob Agendamento</h4>
              <p className="body-md" style={{ fontSize: '0.875rem', marginTop: '4px', color: 'var(--color-tertiary)' }}>
                Ambiente de segurança biológica reforçada e privacidade absoluta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contato;
