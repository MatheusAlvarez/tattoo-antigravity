import React from 'react';
import { Badge } from '../Badge/Badge';
import './SectionHeader.css';

/**
 * Reusable Section Header Component
 * @param {Object} props
 * @param {string} [props.badgeText]
 * @param {string} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.description]
 * @param {'left' | 'center'} [props.align='left']
 * @param {string} [props.className='']
 */
export function SectionHeader({
  badgeText,
  title,
  subtitle,
  description,
  align = 'left',
  className = ''
}) {
  const containerClass = `section-header section-header--${align} ${className}`.trim();

  return (
    <div className={containerClass}>
      {badgeText && <Badge text={badgeText} variant="gold" />}
      {subtitle && <span className="section-header__subtitle label-caps">{subtitle}</span>}
      <h2 className="section-header__title headline-lg">{title}</h2>
      {description && <p className="section-header__description body-lg">{description}</p>}
    </div>
  );
}
