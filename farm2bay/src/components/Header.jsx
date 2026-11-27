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

const DEMO_VOICE_TERMS = ['A2 Milk', 'Mango Pickle', 'Tomato', 'Turmeric'];

export default function Header({
  deliveryCity,
  onChangeCity,
  searchQuery,
  onSearchChange,
  onVoiceSearchComplete,
  totalCount,
  onOpenCart,
  signedInUser,
  onOpenSignIn,
  scrollPct,
}) {
  const [voiceActive, setVoiceActive] = useState(false);

  const handleVoiceOrder = () => {
    if (voiceActive) return;
    setVoiceActive(true);

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        setVoiceActive(false);
        onVoiceSearchComplete(spokenText);
      };

      recognition.onerror = () => {
        const fallback =
          DEMO_VOICE_TERMS[Math.floor(Math.random() * DEMO_VOICE_TERMS.length)];
        setVoiceActive(false);
        onVoiceSearchComplete(fallback);
      };

      recognition.onend = () => {
        setVoiceActive(false);
      };

      recognition.start();
    } else {
      // Automatic smart demo fallback for browsers without SpeechRecognition
      setTimeout(() => {
        const sampleTerm =
          DEMO_VOICE_TERMS[Math.floor(Math.random() * DEMO_VOICE_TERMS.length)];
        setVoiceActive(false);
        onVoiceSearchComplete(sampleTerm);
      }, 1400);
    }
  };

  return (
    <>
      <div className="top-announcement-bar">
        FRESH MORNING HARVEST • DIRECT FROM FARMERS TO YOUR CITY BAY • FREE TRUCK DELIVERY ABOVE ₹499
      </div>

      <header className="store-header">
        <div className="store-container header-row">
          <a href="#top" className="header-brand">
            <Farm2BayLogoMark size={44} />
            <div className="header-brand-text">
              <span className="header-brand-name">
                FARM<strong>2</strong><span>BAY</span>
              </span>
              <span className="header-brand-sub">Farmer&apos;s Organic Market</span>
            </div>
          </a>

          <div className="deliver-box">
            <PinIcon />
            <div className="deliver-meta">
              <span className="deliver-label">DROP BAY PIN</span>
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
                placeholder="Search milk, veggies, pickles, powders..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>

            <button
              type="button"
              className={`voice-order-btn ${voiceActive ? 'listening' : ''}`}
              onClick={handleVoiceOrder}
              title="Speak a product name to search automatically"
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
              aria-label="Open Harvest Crate"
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
              <span>{signedInUser ? signedInUser : 'Market Pass'}</span>
            </button>
          </div>
        </div>

        {/* Highway Route Scroll Progress Strip */}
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