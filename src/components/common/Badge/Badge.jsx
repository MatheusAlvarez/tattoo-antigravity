import React from 'react';
import './Badge.css';

/**
 * Reusable Badge / Label component
 * @param {Object} props
 * @param {string} props.text
 * @param {'gold' | 'crimson' | 'neutral'} [props.variant='gold']
 * @param {string} [props.className='']
 */
export function Badge({ text, variant = 'gold', className = '' }) {
  if (!text) return null;
  return (
    <span className={`badge badge--${variant} ${className}`.trim()}>
      <span className="badge__dot" />
      <span className="badge__text">{text}</span>
    </span>
  );
}
