import React from 'react';
import { Farm2BayLogoMark } from './Illustrations';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="store-container footer-inner">
        <div className="footer-brand-wrap">
          <Farm2BayLogoMark size={40} />
          <div>
            <span className="footer-brand-title">
              FARM<strong>2</strong>BAY
            </span>
            <p>Connecting rural farmers directly with city kitchens every morning.</p>
          </div>
        </div>

        <div className="footer-pills">
          <span className="footer-pill">Pure A2 Dairy</span>
          <span className="footer-pill">Farm Vegetables</span>
          <span className="footer-pill">Artisanal Pickles</span>
          <span className="footer-pill">Stone-Ground Powders</span>
        </div>
      </div>
    </footer>
  );
}