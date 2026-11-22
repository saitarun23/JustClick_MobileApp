import React from 'react';
import { Farm2BayLogoMark } from './Illustrations';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="store-container footer-inner">
        <div className="footer-brand-wrap">
          <Farm2BayLogoMark size={34} />
          <div>
            <span className="footer-brand-title">
              Farm<strong>2</strong>Bay
            </span>
            <p>Connecting rural farmers directly with city kitchens every morning.</p>
          </div>
        </div>
        <p className="footer-note">
          Dairy Products • Vegetables • Pickles • Powdered Products • Other Products
        </p>
      </div>
    </footer>
  );
}