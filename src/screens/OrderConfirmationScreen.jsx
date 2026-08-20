import React from 'react';
import { SuccessIcon } from '../components/Icons';

const OrderConfirmationScreen = ({ orderId = '#QB12345', onTrackOrder, onBackToHome }) => {
  return (
    <div className="confirm-screen">
      <div style={{ height: 44 }} /> {/* Top spacing offset for notch */}
      
      <div className="confirm-middle">
        <div className="success-illustration">
          <div className="success-circle-icon">✓</div>
        </div>
        
        <h1 className="confirm-title">Order Confirmed!</h1>
        <p className="confirm-desc">
          Your order has been placed successfully.
        </p>
        
        <div className="confirm-card">
          <div className="confirm-row">
            <span className="confirm-label">Order ID</span>
            <span className="confirm-value">{orderId}</span>
          </div>
          
          <div className="confirm-row">
            <span className="confirm-label">Estimated Delivery</span>
            <span className="confirm-value" style={{ color: 'var(--success)' }}>25–30 min</span>
          </div>
          
          <div className="confirm-row" style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
            <span className="confirm-label">Status</span>
            <span className="confirm-value" style={{ color: 'var(--primary)' }}>Preparing Meal</span>
          </div>
        </div>
      </div>
      
      <div className="confirm-buttons">
        <button className="btn btn-primary" onClick={onTrackOrder}>
          Track Order
        </button>
        
        <button className="btn btn-outline" onClick={onBackToHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmationScreen;
