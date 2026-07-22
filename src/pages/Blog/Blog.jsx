import React from 'react';
import { SectionHeader } from '../../components/common/SectionHeader/SectionHeader';

export function Blog() {
  return (
    <div className="container section-gap">
      <SectionHeader
        badgeText="Artigos & Conceitos"
        title="Blog Ink & Soul"
        description="Página em construção. Em breve publicaremos artigos sobre a estética da tatuagem contemporânea."
      />
    </div>
  );
}

export default Blog;
