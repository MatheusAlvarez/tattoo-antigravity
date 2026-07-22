import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="stitch-footer">
      <div className="container stitch-footer-container">
        <div className="stitch-footer-grid">
          <div className="stitch-footer-brand-col">
            <h3 className="stitch-footer-brand">EPHEMERAL ART</h3>
            <p className="body-lg stitch-footer-tagline">Arte na pele, projetada para a eternidade.</p>
            <p className="label-caps stitch-footer-copyright">
              © {new Date().getFullYear()} EPHEMERAL ART TATTOO. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div className="stitch-footer-col">
            <h4 className="label-caps stitch-footer-heading">Social</h4>
            <ul className="stitch-footer-list">
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a></li>
            </ul>
          </div>

          <div className="stitch-footer-col">
            <h4 className="label-caps stitch-footer-heading">Legal</h4>
            <ul className="stitch-footer-list">
              <li><Link to="#">Privacy Policy</Link></li>
              <li><Link to="#">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
