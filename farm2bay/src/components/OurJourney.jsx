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
    title: 'Dawn Harvest in Wooden Crates',
    description:
      'Farmers hand-pick crisp vegetables and bottle pure A2 milk at sunrise, packing every harvest into breathable wooden crates.',
  },
  {
    step: '02',
    title: 'Glass Jars & Kraft Paper Bags',
    description:
      'Homemade pickles, stone-ground spice powders, and dairy are sealed in reusable glass jars and kraft paper bags with zero plastic.',
  },
  {
    step: '03',
    title: 'Farm-to-Bay Pickup Truck Run',
    description:
      'Our signature green Farm2Bay pickup trucks carry fresh harvest crates directly from rural farms along the highway to your city bay.',
  },
  {
    step: '04',
    title: 'Doorstep Delivery to Your Kitchen',
    description:
      'Neighborhood riders bring your wooden crate or paper grocery bag right to your door while everything is still farm-fresh.',
  },
];

export default function OurJourney() {
  const [sectionRef, isVisible] = useScrollReveal(0.12);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const progressPct = ((activeStep + 1) / JOURNEY_STEPS.length) * 100;
  const truckLeftPct = Math.min(92, Math.max(10, progressPct - 8));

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
            Click any stage below to track how your daily harvest travels directly from partner farms to your doorstep.
          </p>
        </div>

        {/* Interactive Highway Track with Moving Green Pickup Truck */}
        <div className="journey-highway-wrap" aria-hidden="true">
          <div
            className="journey-moving-truck"
            style={{ left: `${truckLeftPct}%` }}
          >
            <FarmTruckIllustration />
          </div>
          <div className="journey-route-bar">
            <div
              className="journey-route-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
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
                  {isCurrent && <span className="journey-live-tag">ACTIVE</span>}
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