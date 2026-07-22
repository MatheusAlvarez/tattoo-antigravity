import React from 'react';
import './EditorialQuote.css';

export function EditorialQuote() {
  return (
    <section className="editorial-quote-section section-gap">
      <div className="container editorial-quote-container">
        <span className="editorial-quote-mark">“</span>
        <blockquote className="headline-md editorial-quote-text">
          "Experiência impecável. A atenção aos detalhes e a higiene do estúdio são de outro mundo.
          A obra na minha pele superou qualquer expectativa."
        </blockquote>
        <cite className="label-caps editorial-quote-author">
          — Mariana S., Colecionadora de Arte
        </cite>
      </div>
    </section>
  );
}
