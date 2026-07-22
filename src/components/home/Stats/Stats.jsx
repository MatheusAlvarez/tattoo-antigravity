import React from 'react';
import './Stats.css';

export function Stats() {
  const stats = [
    { value: '500+', label: 'Tatuagens' },
    { value: '8 Anos', label: 'de Arte' },
    { value: '4.9', label: 'Estrelas' },
    { value: '97%', label: 'Retorno' },
  ];

  return (
    <section className="stats-section">
      <div className="container stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <span className="stat-value headline-md">{stat.value}</span>
            <span className="stat-label label-caps">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
