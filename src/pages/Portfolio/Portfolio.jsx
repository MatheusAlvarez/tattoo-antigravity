import React, { useState } from 'react';
import './Portfolio.css';

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Blackwork', 'Fine Line', 'Realism', 'Old School'];

  const works = [
    {
      id: '1',
      title: 'Geometric Flora',
      category: 'Blackwork',
      artist: 'Elena R.',
      image: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '2',
      title: 'Anatomy of Silence',
      category: 'Fine Line',
      artist: 'Marcus T.',
      image: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '3',
      title: 'Classical Decay',
      category: 'Realism',
      artist: 'Sarah J.',
      image: 'https://images.unsplash.com/photo-1568515045052-f728fb0498a3?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '4',
      title: 'Monochrome Tide',
      category: 'Blackwork',
      artist: 'Kenji M.',
      image: 'https://images.unsplash.com/photo-1590246814884-57857d4dfe60?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '5',
      title: 'Efemérides Celestes',
      category: 'Fine Line',
      artist: 'Elena R.',
      image: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bd472?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: '6',
      title: 'Monólito de Obsidiana',
      category: 'Realism',
      artist: 'Marcus T.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    },
  ];

  const filteredWorks = activeFilter === 'All'
    ? works
    : works.filter((w) => w.category === activeFilter);

  return (
    <div className="portfolio-page container">
      <div className="portfolio-canvas glass-panel">
        {/* Header & Filter Controls */}
        <header className="portfolio-header">
          <div className="portfolio-header-content">
            <h1 className="headline-lg portfolio-title">Galeria de Obras</h1>
            <p className="body-lg portfolio-desc">
              Uma seleção curada das nossas peças autorais mais marcantes, explorando a permanência da alta arte na tela viva.
            </p>
          </div>

          <div className="portfolio-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn label-caps ${activeFilter === filter ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </header>

        {/* Gallery Grid */}
        <div className="portfolio-masonry-grid">
          {filteredWorks.map((item) => (
            <div key={item.id} className="portfolio-art-card">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="portfolio-art-overlay">
                <span className="label-caps portfolio-art-category">{item.category}</span>
                <h3 className="headline-md portfolio-art-title">{item.title}</h3>
                <span className="body-md portfolio-art-artist">
                  Por {item.artist}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
