import React from 'react';
import './Sobre.css';

export function Sobre() {
  const timelineEvents = [
    {
      year: '2015',
      title: 'The Inception',
      description: 'Arthur Black opens a private atelier, focusing exclusively on large-scale, conceptual blackwork.',
    },
    {
      year: '2019',
      title: 'Expansion & Refinement',
      description: 'Moving to the current flagship space, integrating fine art curation alongside tattoo practice.',
    },
  ];

  return (
    <div className="sobre-page container">
      {/* Hero Section */}
      <section className="sobre-hero">
        <div className="sobre-hero-grid">
          <div className="sobre-hero-text">
            <h1 className="display-lg sobre-hero-title">Elevating Permanence.</h1>
            <p className="body-lg sobre-hero-desc">
              Founded by Arthur Black, Ephemeral Art redefines the tattoo experience. We bridge the gap between ancient ritual and contemporary fine art, offering an exclusive sanctuary for those seeking profound self-expression.
            </p>
          </div>
          <div className="sobre-hero-media">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
              alt="Arthur Black Founder"
              className="sobre-founder-img"
            />
          </div>
        </div>
      </section>

      {/* The Studio Space / Sanctuary */}
      <section className="sobre-sanctuary section-gap">
        <div className="sanctuary-grid">
          <div className="sanctuary-info">
            <h2 className="headline-md sanctuary-title">The Sanctuary</h2>
            <p className="body-md sanctuary-desc">
              Designed to strip away distractions, our studio embraces an elegant brutalist aesthetic. Pure white walls contrast with stark black furnishings and state-of-the-art equipment, creating a gallery-like atmosphere where the art remains the sole focus.
            </p>
          </div>
          <div className="sanctuary-gallery">
            <div className="sanctuary-img-wrapper">
              <img
                src="https://images.unsplash.com/photo-1590246814884-57857d4dfe60?q=80&w=800&auto=format&fit=crop"
                alt="Studio Interior"
                loading="lazy"
              />
            </div>
            <div className="sanctuary-img-wrapper">
              <img
                src="https://images.unsplash.com/photo-1568515045052-f728fb0498a3?q=80&w=800&auto=format&fit=crop"
                alt="Studio Equipment"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Timeline */}
      <section className="sobre-mission section-gap">
        <div className="mission-card glass-panel">
          <div className="mission-grid">
            <div className="mission-statement">
              <span className="label-caps mission-label">OUR MISSION</span>
              <p className="headline-md mission-text">
                To treat every body as a masterpiece, demanding the same critical rigor and aesthetic purity found in classical fine art.
              </p>
            </div>

            <div className="timeline-container">
              {timelineEvents.map((item, index) => (
                <div key={index} className="timeline-item">
                  <span className="timeline-dot" />
                  <span className="label-caps timeline-year">{item.year}</span>
                  <h4 className="headline-md timeline-title">{item.title}</h4>
                  <p className="body-md timeline-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Sobre;
