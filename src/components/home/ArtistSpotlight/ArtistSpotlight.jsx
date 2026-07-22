import React from 'react';
import { SectionHeader } from '../../common/SectionHeader/SectionHeader';
import { Card } from '../../common/Card/Card';
import './ArtistSpotlight.css';

export function ArtistSpotlight() {
  const artists = [
    {
      id: '1',
      name: 'Elena Rostova',
      role: 'FOUNDER & FINE LINE SPECIALIST',
      description: 'Especialista em microrrealismo, retratos anatômicos e traços cirúrgicos de inspiração clássica.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
      badgeText: 'MESTRE SENIOR',
    },
    {
      id: '2',
      name: 'Viktor Vance',
      role: 'DARKWORK & GEOMETRY ARTIST',
      description: 'Desenvolve peças monumentais em sombreados profundos, pontilhismo pesado e simetria sacra.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
      badgeText: 'RESIDENTE',
    },
    {
      id: '3',
      name: 'Maya Lin',
      role: 'ORNAMENTAL & BLACKWORK',
      description: 'Mestre em tatuagem ornamental orgânica adaptada ao fluxo musculotendíneo corporal.',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop',
      badgeText: 'RESIDENTE',
    },
  ];

  return (
    <section className="artist-spotlight-section section-gap">
      <div className="container">
        <SectionHeader
          badgeText="MESTRES RESIDENTES"
          title="Corpo Docente de Artistas"
          subtitle="EXCELÊNCIA & TÉCNICA"
          description="Profissionais de renome internacional dedicados a transformar cada sessão em uma obra-prima permanente."
        />

        <div className="artist-grid">
          {artists.map((artist) => (
            <Card
              key={artist.id}
              title={artist.name}
              subtitle={artist.role}
              description={artist.description}
              image={artist.image}
              badgeText={artist.badgeText}
              className="artist-card"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
