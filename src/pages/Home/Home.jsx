import React from 'react';
import { Hero } from '../../components/home/Hero/Hero';
import { PortfolioPreview } from '../../components/home/PortfolioPreview/PortfolioPreview';
import { ProcessTeaser } from '../../components/home/ProcessTeaser/ProcessTeaser';
import { ArtistSpotlight } from '../../components/home/ArtistSpotlight/ArtistSpotlight';
import { BookingCTA } from '../../components/home/BookingCTA/BookingCTA';
import './Home.css';

export function Home() {
  return (
    <div className="home-page">
      <Hero />
      <PortfolioPreview />
      <ProcessTeaser />
      <ArtistSpotlight />
      <BookingCTA />
    </div>
  );
}

export default Home;
