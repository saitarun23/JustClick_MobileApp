import React, { useState } from 'react';
import { CheckBadgeIcon, FarmTruckIllustration } from './Illustrations';
import '../styles/drawer.css';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [deliverySlot, setDeliverySlot] = useState('dawn');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeDeliveryThreshold = 499;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - subtotal);
  const deliveryFee = subtotal === 0 || subtotal >= freeDeliveryThreshold ? 0 : 35;

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 2600);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h3>Your Harvest Crate</h3>
            <p className="drawer-sub">Packed in wooden crates &amp; reusable glass jars</p>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Delivery Slot Quick Picker */}
        <div className="slot-selector-row">
          <button
            type="button"
            className={`slot-pill-btn ${deliverySlot === 'dawn' ? 'active' : ''}`}
            onClick={() => setDeliverySlot('dawn')}
          >
            Dawn Slot • 6:30 AM
          </button>
          <button
            type="button"
            className={`slot-pill-btn ${deliverySlot === 'evening' ? 'active' : ''}`}
            onClick={() => setDeliverySlot('evening')}
          >
            Evening Slot • 5:30 PM
          </button>
        </div>

        <div className="delivery-meter">
          <div className="meter-label-row">
            {remainingForFree === 0 ? (
              <span className="meter-unlocked">
                <CheckBadgeIcon size={16} />
                Free Farm-to-Bay Truck Delivery Unlocked!
              </span>
            ) : (
              <span>
                Add <strong>₹{remainingForFree}</strong> more for FREE truck delivery
              </span>
            )}
          </div>
          <div className="meter-bar">
            <div
              className="meter-fill"
              style={{
                width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%`,
              }}
            />
          </div>
        </div>

        {orderPlaced ? (
          <div className="order-success-box">
            <FarmTruckIllustration className="success-truck-svg" />
            <h4>Crate Dispatched to Farm!</h4>
            <p>
              Our green Farm2Bay truck is loading your fresh harvest for the{' '}
              <strong>{deliverySlot === 'dawn' ? '6:30 AM Dawn' : '5:30 PM Evening'}</strong>{' '}
              bay run.
            </p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="empty-cart-box">
            <p>Your wooden harvest crate is empty.</p>
            <button type="button" className="primary-btn" onClick={onClose}>
              Browse Farmer&apos;s Market
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-info">
                    <span className="cart-item-cat">{item.categoryLabel}</span>
                    <h4>{item.name}</h4>
                    <small>
                      {item.unit} • ₹{item.price}
                    </small>
                  </div>

                  <div className="qty-stepper">
                    <button type="button" onClick={() => onUpdateQty(item.id, item.qty - 1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => onUpdateQty(item.id, item.qty + 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="bill-row">
                <span>Harvest Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="bill-row">
                <span>Farm-to-Bay Truck Fee</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="bill-row bill-total">
                <span>Total Payable</span>
                <span>₹{subtotal + deliveryFee}</span>
              </div>
              <button type="button" className="primary-btn checkout-btn" onClick={handleCheckout}>
                Dispatch Farm Crate • ₹{subtotal + deliveryFee}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}