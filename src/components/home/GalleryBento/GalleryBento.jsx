import React from 'react';
import { Link } from 'react-router-dom';
import './GalleryBento.css';

export function GalleryBento() {
  const items = [
    {
      id: '1',
      title: 'Renascimento',
      category: 'Realismo / Black & Grey',
      image: 'https://images.unsplash.com/photo-1568515045052-f728fb0498a3?q=80&w=1200&auto=format&fit=crop',
      isLarge: true,
    },
    {
      id: '2',
      title: 'Geometria Sombria',
      category: 'Blackwork',
      image: 'https://images.unsplash.com/photo-1590246814884-57857d4dfe60?q=80&w=800&auto=format&fit=crop',
      isLarge: false,
    },
    {
      id: '3',
      title: 'Efemérides',
      category: 'Fine Line Surrealista',
      image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop',
      isLarge: false,
    },
  ];

  return (
    <section className="gallery-bento-section section-gap" id="galeria">
      <div className="container">
        <div className="gallery-bento-header">
          <div>
            <span className="label-caps gallery-bento-label">PORTFOLIO</span>
            <h2 className="headline-lg gallery-bento-title">Obras Recentes</h2>
          </div>
          <Link to="/portfolio" className="gallery-bento-link label-caps">
            Ver Arquivo Completo →
          </Link>
        </div>

        <div className="bento-grid">
          {items.map((item) => (
            <div
              key={item.id}
              className={`bento-card ${item.isLarge ? 'bento-card--large' : ''}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="bento-overlay">
                <h3 className="headline-md bento-item-title">{item.title}</h3>
                <span className="label-caps bento-item-cat">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
