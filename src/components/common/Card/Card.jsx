import React from 'react';
import { Badge } from '../Badge/Badge';
import './Card.css';

/**
 * Reusable Card Component
 * @param {Object} props
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.description]
 * @param {string} [props.image]
 * @param {string} [props.badgeText]
 * @param {Function} [props.onClick]
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export function Card({
  title,
  subtitle,
  description,
  image,
  badgeText,
  onClick,
  className = '',
  children
}) {
  const isInteractive = Boolean(onClick);
  const cardClass = `card ${isInteractive ? 'card--interactive' : ''} ${className}`.trim();

  return (
    <article className={cardClass} onClick={onClick}>
      {image && (
        <div className="card__media">
          <img src={image} alt={title || 'Arte do estúdio'} loading="lazy" />
          {badgeText && (
            <div className="card__badge">
              <Badge text={badgeText} variant="gold" />
            </div>
          )}
        </div>
      )}
      
      <div className="card__body">
        {subtitle && <span className="card__subtitle label-caps">{subtitle}</span>}
        {title && <h3 className="card__title headline-md">{title}</h3>}
        {description && <p className="card__description body-md">{description}</p>}
        {children}
      </div>
    </article>
  );
}
