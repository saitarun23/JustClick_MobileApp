import React from 'react';
import { Mark } from './Doodle.jsx';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="f-circles" aria-hidden="true"><i /><i /><i /></div>
      <div className="f-inner">
        <Mark size={46} />
        <h2 className="script">farm<span>2</span>bay</h2>
        <p>Good for nature · Good for you</p>
        <hr className="dots" />
        <nav>
          <a href="#menu">Menu</a>
          <a href="#market">Market</a>
          <a href="#journey">Journey</a>
        </nav>
        <small>© 2026 Urmistek</small>
      </div>
    </footer>
  );
}