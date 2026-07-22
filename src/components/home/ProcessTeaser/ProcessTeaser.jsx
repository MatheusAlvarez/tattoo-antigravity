import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../../common/SectionHeader/SectionHeader';
import { Button } from '../../common/Button/Button';
import './ProcessTeaser.css';

export function ProcessTeaser() {
  const steps = [
    {
      number: '01',
      title: 'Consultoria Conceitual',
      subtitle: 'ALINHAMENTO ARTÍSTICO',
      description: 'Diálogo profundo para compreender a intenção, significado e fluxo anatômico da obra em seu corpo.',
    },
    {
      number: '02',
      title: 'Desenho Autoral Único',
      subtitle: 'CRIAÇÃO EXCLUSIVA',
      description: 'Desenvolvimento do stencil autoral do zero. Nenhuma obra é replicada; sua peça é estritamente 1 de 1.',
    },
    {
      number: '03',
      title: 'Ritual de Aplicação',
      subtitle: 'SESSÃO PRIVADA',
      description: 'Execução em ambiente asséptico de alta precisão, música ambiente curada e pigmentos de alta pureza.',
    },
  ];

  return (
    <section className="process-teaser-section section-gap">
      <div className="container">
        <SectionHeader
          badgeText="METODOLOGIA RITUALÍSTICA"
          title="Do Conceito à Pigmentação"
          subtitle="PROCESSO CRIATIVO"
          description="Entenda como transformamos a sua ideia em uma obra de arte atemporal gravada na pele."
        />

        <div className="process-grid">
          {steps.map((step) => (
            <div key={step.number} className="process-step-card glass-panel">
              <span className="process-step-num">{step.number}</span>
              <span className="process-step-sub label-caps">{step.subtitle}</span>
              <h3 className="process-step-title headline-md">{step.title}</h3>
              <p className="process-step-desc body-md">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="process-action-box">
          <Link to="/processo-criativo">
            <Button variant="ghost" size="md">
              Conhecer o Manifesto de Criação →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
