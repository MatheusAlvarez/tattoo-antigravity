import React from 'react';
import { Navbar } from './Navbar/Navbar';
import { Footer } from './Footer/Footer';

/**
 * Main Application Layout Wrapper
 * @param {Object} props
 * @param {React.ReactNode} props.children
 */
export function Layout({ children }) {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="app-main" style={{ paddingTop: '100px', minHeight: 'calc(100vh - 400px)' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
