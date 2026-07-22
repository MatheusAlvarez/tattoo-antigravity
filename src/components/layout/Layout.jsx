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
    <div className="app-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main className="app-main" style={{ flexGrow: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
