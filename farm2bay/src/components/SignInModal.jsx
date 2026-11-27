import React, { useState } from 'react';
import '../styles/drawer.css';

export default function SignInModal({ isOpen, onClose, onSignIn }) {
  const [phoneInput, setPhoneInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    onSignIn(phoneInput.trim());
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="signin-modal" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3>Farm2Bay Market Pass</h3>
            <p className="drawer-sub">Track morning truck dispatches &amp; crate returns</p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="signin-form">
          <label htmlFor="customer-name">Your Name or Mobile Number</label>
          <input
            id="customer-name"
            type="text"
            placeholder="e.g. Varun or 9876543210"
            value={phoneInput}
            onChange={(e) => setPhoneInput(e.target.value)}
            required
          />
          <button type="submit" className="primary-btn checkout-btn">
            Activate Market Pass
          </button>
        </form>
      </div>
    </div>
  );
}