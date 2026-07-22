import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeader } from '../../common/SectionHeader/SectionHeader';
import { Card } from '../../common/Card/Card';
import { Button } from '../../common/Button/Button';
import './PortfolioPreview.css';

export function PortfolioPreview() {
  const works = [
    {
      id: '1',
      title: 'Monólito Cósmico',
      subtitle: 'DARKWORK / HIGH CONTRAST',
      description: 'Composição de geometria sagrada e sombras profundas em estamparia brutalista.',
      image: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=800&auto=format&fit=crop',
      badgeText: 'AUTORAL',
    },
    {
      id: '2',
      title: 'Botânica Surrealista',
      subtitle: 'FINE LINE / BOTANICAL',
      description: 'Micro-linhas cirúrgicas com gradiente sutil simulando gravuras do século XIX.',
      image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop',
      badgeText: 'DESTAQUE',
    },
    {
      id: '3',
      title: 'Simetria Sacra',
      subtitle: 'ORNAMENTAL BLACKWORK',
      description: 'Harmonização de padrões anatômicos inspirados na arquitetura gótica e minimalista.',
      image: 'https://images.unsplash.com/photo-1590246814884-57857d4dfe60?q=80&w=800&auto=format&fit=crop',
      badgeText: 'EXCLUSIVO',
    },
    {
      id: '4',
      title: 'Retrato de Obsidiana',
      subtitle: 'BLACK & GREY REALISM',
      description: 'Estudo figurativo de textura de pele e luz com transições orgânicas de tinta.',
      image: 'https://images.unsplash.com/photo-1568515045052-f728fb0498a3?q=80&w=800&auto=format&fit=crop',
      badgeText: 'AUTORAL',
    },
  ];

  return (
    <section className="portfolio-preview-section section-gap">
      <div className="container">
        <SectionHeader
          badgeText="GALERIA AUTORAL"
          title="Obras Permanentes em Destaque"
          subtitle="EXPRESSÃO ARTÍSTICA"
          description="Cada peça gravada pelo estúdio é um projeto original, projetado sob medida para respeitar as linhas naturais da anatomia."
        />

        <div className="portfolio-grid">
          {works.map((work) => (
            <Card
              key={work.id}
              title={work.title}
              subtitle={work.subtitle}
              description={work.description}
              image={work.image}
              badgeText={work.badgeText}
              className="portfolio-card"
            />
          ))}
        </div>

        <div className="portfolio-action-box">
          <Link to="/portfolio">
            <Button variant="secondary" size="lg">
              Ver Acervo Completo de Obras →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
