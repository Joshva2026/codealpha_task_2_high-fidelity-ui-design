import React, { useState, useEffect } from 'react';
import TopAppBar from '../components/TopAppBar';
import StatusStepper from '../components/StatusStepper';

const STEPPER_STEPS = [
  'Order Placed',
  'Preparing your meal',
  'Out for Delivery',
  'Delivered'
];

const OrderTrackingScreen = ({ onBack }) => {
  const [riderProgress, setRiderProgress] = useState(0); // 0 to 100
  const [currentStep, setCurrentStep] = useState(2); // Starts at "Out for Delivery"
  const [timeLeft, setTimeLeft] = useState(15); // Starts at 15 min remaining
  const [showCallAlert, setShowCallAlert] = useState(false);

  useEffect(() => {
    // Simulate order progress over time
    const interval = setInterval(() => {
      setRiderProgress((prev) => {
        const next = prev + 5;
        if (next >= 100) {
          clearInterval(interval);
          setCurrentStep(3); // Delivered
          setTimeLeft(0);
          return 100;
        }
        
        // Sync stepper based on progress
        if (next < 20) {
          setCurrentStep(1); // Preparing
          setTimeLeft(22);
        } else if (next < 85) {
          setCurrentStep(2); // Out for Delivery
          // Decrease time left linearly
          setTimeLeft(Math.max(1, Math.round(15 * (1 - (next - 20) / 65))));
        } else {
          setCurrentStep(2);
          setTimeLeft(1);
        }
        
        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // Map coordinates path calculation for delivery rider
  // Start point (Restaurant): x=40, y=140
  // Midpoint corner: x=240, y=140
  // End point (Home): x=240, y=40
  let riderX = 40;
  let riderY = 140;

  if (riderProgress <= 60) {
    // Move horizontally from left (40) to right corner (240)
    const factor = riderProgress / 60;
    riderX = 40 + (200 * factor);
  } else {
    // Move vertically from corner (140) to top (40)
    riderX = 240;
    const factor = (riderProgress - 60) / 40;
    riderY = 140 - (100 * factor);
  }

  const handleCall = () => {
    setShowCallAlert(true);
    setTimeout(() => {
      setShowCallAlert(false);
    }, 3000);
  };

  return (
    <div className="tracking-screen">
      <TopAppBar title="Track Order" onBack={onBack} />

      {/* Dynamic Call Toast Notification inside Phone Viewport */}
      {showCallAlert && (
        <div 
          className="toast-message" 
          style={{ 
            top: 60, 
            background: 'var(--success)', 
            boxShadow: '0 8px 20px rgba(22, 163, 74, 0.3)' 
          }}
        >
          <span style={{ fontSize: 16 }}>📞</span>
          <span>Calling Rahul (Delivery Partner) at +91 98765 43210...</span>
        </div>
      )}

      {/* Map View Area */}
      <div className="map-container">
        <div className="map-placeholder">
          {/* Custom SVG Map with styled vector roads */}
          <svg className="svg-map" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
            {/* Background Map Styling */}
            <rect width="320" height="200" fill="#f8fafc" />
            
            {/* Road Grid Layouts */}
            <path d="M 0 140 L 320 140" stroke="#cbd5e1" strokeWidth="24" strokeLinecap="square" fill="none" />
            <path d="M 240 0 L 240 200" stroke="#cbd5e1" strokeWidth="24" strokeLinecap="square" fill="none" />
            <path d="M 40 40 L 40 200" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="square" fill="none" />
            <path d="M 0 40 L 240 40" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="square" fill="none" />
            
            {/* Dashed Road Center Lines */}
            <path d="M 0 140 L 320 140" stroke="#ffffff" strokeWidth="2" strokeDasharray="6,8" fill="none" />
            <path d="M 240 0 L 240 200" stroke="#ffffff" strokeWidth="2" strokeDasharray="6,8" fill="none" />
            
            {/* Green Delivery Route Overlay */}
            <path 
              d="M 40 140 L 240 140 L 240 40" 
              stroke="var(--accent)" 
              strokeWidth="6" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              fill="none" 
              opacity="0.75" 
            />

            {/* Restaurant Pin Icon Marker */}
            <g transform="translate(40, 140)">
              <circle r="12" fill="var(--primary)" stroke="white" strokeWidth="2" />
              <text y="4" font-size="12" text-anchor="middle" fill="white" font-weight="bold">🍕</text>
            </g>

            {/* Home Pin Icon Marker */}
            <g transform="translate(240, 40)">
              <circle r="12" fill="var(--success)" stroke="white" strokeWidth="2" />
              <text y="4" font-size="12" text-anchor="middle" fill="white" font-weight="bold">🏠</text>
            </g>
          </svg>

          {/* Animated Delivery Rider Marker */}
          <div 
            className="map-rider-pin"
            style={{ 
              left: `${(riderX / 320) * 100}%`, 
              top: `${(riderY / 200) * 100}%`,
              transform: 'translate(-50%, -50%)',
              transition: 'left 2.5s linear, top 2.5s linear'
            }}
          >
            🛵
          </div>
        </div>
      </div>

      {/* Info Drawer Details */}
      <div className="tracking-info-drawer">
        <h2 className="tracking-time-left">
          {timeLeft > 0 ? `${timeLeft} min remaining` : 'Your food has arrived!'}
        </h2>
        <p className="tracking-time-sub">
          {timeLeft > 0 ? (
            <>
              <span className="success-circle-icon" style={{ fontSize: 8, display: 'inline-block', verticalAlign: 'middle', animation: 'none' }}>●</span>
              <span>On time • Rahul is moving fast</span>
            </>
          ) : (
            <span style={{ color: 'var(--success)', fontWeight: 600 }}>Please collect your order at the door</span>
          )}
        </p>

        <div className="tracking-progress-bar">
          <div 
            className="tracking-progress-fill" 
            style={{ 
              width: `${riderProgress}%`, 
              backgroundColor: currentStep === 3 ? 'var(--success)' : 'var(--accent)',
              transition: 'width 2.5s linear' 
            }} 
          />
        </div>

        {/* Stepper Status list */}
        <StatusStepper 
          currentStep={currentStep} 
          steps={STEPPER_STEPS} 
        />

        {/* Delivery Rider Details */}
        <div className="partner-card">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
            alt="Delivery partner Rahul" 
            className="partner-avatar"
          />
          <div className="partner-info">
            <h4 className="partner-name">Rahul</h4>
            <span className="partner-role">Delivery Partner</span>
          </div>
          <button 
            className="btn btn-outline" 
            onClick={handleCall}
            style={{ width: 'auto', padding: '8px 16px', fontSize: 13 }}
          >
            📞 Call
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingScreen;
