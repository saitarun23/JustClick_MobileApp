import React, { useEffect, useState } from 'react';
import {
  FarmTruckIllustration,
  JourneyCrateHandsArt,
  JourneyDeliveryPartnerArt,
  JourneyPaperBagArt,
} from './Illustrations';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/journey.css';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Morning Harvest in Wooden Crates',
    description:
      'Farmers hand-pick fresh vegetables and bottle pure A2 milk at dawn, packing every harvest straight into breathable wooden crates.',
  },
  {
    step: '02',
    title: 'Eco Paper Bags & Glass Jar Packing',
    description:
      'Traditional pickles, stone-ground spice powders, and dairy are sealed in glass jars and eco-friendly kraft grocery bags with zero plastic.',
  },
  {
    step: '03',
    title: 'Farm-to-Bay Pickup Truck Transit',
    description:
      'Our dedicated Farm2Bay pickup trucks carry fresh harvest crates directly from rural farms along the highway into your city bay.',
  },
  {
    step: '04',
    title: 'Doorstep Delivery to Your Kitchen',
    description:
      'Local Farm2Bay delivery partners bring your wooden crate and grocery bag straight to your doorstep while everything is still crisp.',
  },
];

export default function OurJourney() {
  const [sectionRef, isVisible] = useScrollReveal(0.12);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-journey"
      className={`journey-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="store-container">
        <div className="journey-heading">
          <span className="eyebrow-tag">FROM RURAL FARMS TO YOUR CITY BAY</span>
          <h2>Our Farm-to-Bay Journey</h2>
          <p>
            Follow how your daily dairy, vegetables, pickles, and spice powders travel directly
            from partner farms to your doorstep.
          </p>
        </div>

        {/* Animated Route Progress Line Connecting All 4 Stages */}
        <div className="journey-route-bar" aria-hidden="true">
          <div
            className="journey-route-fill"
            style={{ width: `${((activeStep + 1) / JOURNEY_STEPS.length) * 100}%` }}
          />
        </div>

        <div className="journey-cards-grid">
          {JOURNEY_STEPS.map((item, idx) => {
            const isCurrent = activeStep === idx;
            return (
              <article
                key={item.step}
                className={`journey-stage-card ${isCurrent ? 'active-stage' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="journey-card-top">
                  <span className="journey-step-pill">STAGE {item.step}</span>
                  {isCurrent && <span className="journey-live-dot" />}
                </div>

                <div className="journey-visual-box">
                  {idx === 0 && <JourneyCrateHandsArt />}
                  {idx === 1 && <JourneyPaperBagArt />}
                  {idx === 2 && (
                    <div className="journey-truck-anim-wrap">
                      <FarmTruckIllustration className="journey-truck-svg" />
                    </div>
                  )}
                  {idx === 3 && <JourneyDeliveryPartnerArt />}
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}