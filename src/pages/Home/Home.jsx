import React from 'react';
import { Hero } from '../../components/home/Hero/Hero';
import { Stats } from '../../components/home/Stats/Stats';
import { StylesPreview } from '../../components/home/StylesPreview/StylesPreview';
import { GalleryBento } from '../../components/home/GalleryBento/GalleryBento';
import { EditorialQuote } from '../../components/home/EditorialQuote/EditorialQuote';
import { FinalCTA } from '../../components/home/FinalCTA/FinalCTA';
import './Home.css';

export function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Stats />
      <StylesPreview />
      <GalleryBento />
      <EditorialQuote />
      <FinalCTA />
    </div>
  );
}

export default Home;
