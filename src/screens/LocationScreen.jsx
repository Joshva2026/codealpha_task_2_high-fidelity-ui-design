import React, { useState } from 'react';
import TopAppBar from '../components/TopAppBar';
import { MarkerIcon, GPSIcon } from '../components/Icons';

const LocationScreen = ({ onBack, onContinue, address, setAddress }) => {
  const [localAddress, setLocalAddress] = useState(address || '');
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (!localAddress.trim()) {
      setError('Please enter a delivery address to continue.');
      return;
    }
    setError('');
    setAddress(localAddress);
    onContinue(localAddress);
  };

  const handleUseGPS = () => {
    const defaultGPSAddress = '123 Main Street, Bangalore';
    setLocalAddress(defaultGPSAddress);
    setAddress(defaultGPSAddress);
    setError('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopAppBar title="Location" onBack={onBack} />
      
      <div className="location-screen">
        <div className="location-top">
          <div className="location-illustration">
            📍
          </div>
          
          <h1 className="location-title">Where should we deliver?</h1>
          <p className="location-desc">
            Set your location to discover restaurants near you.
          </p>
          
          <div className="location-input-container">
            <div className="input-group">
              <label className="input-label" htmlFor="address-input">
                Delivery Address
              </label>
              <input
                id="address-input"
                type="text"
                className="input-field"
                placeholder="Enter your delivery address"
                value={localAddress}
                onChange={(e) => {
                  setLocalAddress(e.target.value);
                  setError('');
                }}
              />
              {error && (
                <span style={{ color: 'var(--error)', fontSize: 12, textAlign: 'left', marginTop: 4 }}>
                  {error}
                </span>
              )}
            </div>
            
            <button className="location-btn-gps" onClick={handleUseGPS}>
              <GPSIcon color="var(--primary)" size={16} />
              Use Current Location
            </button>
          </div>
        </div>
        
        <button className="btn btn-primary" onClick={handleContinue}>
          Continue
        </button>
      </div>
    </div>
  );
};

export default LocationScreen;
