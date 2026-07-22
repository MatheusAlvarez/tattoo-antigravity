import React from 'react';
import './StylesPreview.css';

export function StylesPreview() {
  return (
    <section className="styles-preview-section section-gap">
      <div className="container">
        {/* Style 01 - Blackwork */}
        <div className="style-row">
          <div className="style-info">
            <span className="label-caps style-label">01 / ESTILO</span>
            <h2 className="headline-lg style-title">Blackwork</h2>
            <p className="body-lg style-desc">
              Contraste absoluto. Trabalhos que exploram a profundidade do negro puro,
              criando formas geométricas, florais densos e abstrações de forte impacto visual.
            </p>
          </div>
          <div className="style-media style-media--square">
            <img
              src="https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=800&auto=format&fit=crop"
              alt="Blackwork Tattoo Style"
              loading="lazy"
            />
          </div>
        </div>

        <div className="separator-line" />

        {/* Style 02 - Fine Line */}
        <div className="style-row style-row--reverse">
          <div className="style-media style-media--rect">
            <img
              src="https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?q=80&w=800&auto=format&fit=crop"
              alt="Fine Line Tattoo Style"
              loading="lazy"
            />
          </div>
          <div className="style-info">
            <span className="label-caps style-label">02 / ESTILO</span>
            <h2 className="headline-lg style-title">Fine Line</h2>
            <p className="body-lg style-desc">
              Precisão cirúrgica. Traços sutis e delicados para artes minimalistas e detalhistas.
              Elegância atemporal gravada de forma fluida.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
