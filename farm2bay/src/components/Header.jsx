import React, { useState } from 'react';
import {
  BasketIcon,
  Farm2BayLogoMark,
  MicIcon,
  PinIcon,
  SearchIcon,
  UserIcon,
} from './Illustrations';
import '../styles/header.css';

export default function Header({
  deliveryCity,
  onChangeCity,
  searchQuery,
  onSearchChange,
  totalCount,
  onOpenCart,
  signedInUser,
  onOpenSignIn,
  scrollPct,
}) {
  const [voiceActive, setVoiceActive] = useState(false);

  const handleVoiceOrder = () => {
    setVoiceActive(true);
    setTimeout(() => {
      setVoiceActive(false);
    }, 2200);
  };

  return (
    <>
      <div className="top-announcement-bar">
        Discover Trusted Organic Farm Products Across Curated Categories — Shop Naturally Today!
      </div>

      <header className="store-header">
        <div className="store-container header-row">
          <a href="#top" className="header-brand">
            <Farm2BayLogoMark size={40} />
            <div className="header-brand-text">
              <span className="header-brand-name">
                Farm<strong>2</strong>Bay
              </span>
              <span className="header-brand-sub">Organic Health Market</span>
            </div>
          </a>

          <div className="deliver-box">
            <PinIcon />
            <div className="deliver-meta">
              <span className="deliver-label">DELIVER TO</span>
              <select
                aria-label="Delivery Location"
                value={deliveryCity}
                onChange={(e) => onChangeCity(e.target.value)}
                className="deliver-select"
              >
                <option value="500081, Hyderabad">500081, Hyderabad</option>
                <option value="535002, Vizianagaram">535002, Vizianagaram</option>
                <option value="530003, Visakhapatnam">530003, Visakhapatnam</option>
              </select>
            </div>
          </div>

          <div className="header-search-group">
            <div className="search-input-wrap">
              <SearchIcon />
              <input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>

            <button
              type="button"
              className={`voice-order-btn ${voiceActive ? 'listening' : ''}`}
              onClick={handleVoiceOrder}
            >
              <MicIcon />
              <span>{voiceActive ? 'Listening...' : 'Voice order'}</span>
            </button>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="bag-icon-btn"
              onClick={onOpenCart}
              aria-label="Open Basket"
            >
              <BasketIcon />
              <span className="bag-badge">{totalCount}</span>
            </button>

            <button
              type="button"
              className="signin-pill-btn"
              onClick={onOpenSignIn}
            >
              <UserIcon />
              <span>{signedInUser ? signedInUser : 'Sign in'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Farm-to-Bay Scroll Progress Strip */}
        <div className="header-scroll-track" aria-hidden="true">
          <div
            className="header-scroll-fill"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>
    </>
  );
}