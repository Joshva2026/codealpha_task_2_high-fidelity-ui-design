import React from 'react';

const WelcomeScreen = ({ onGetStarted, onLogin }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-hero-container">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" 
          alt="Delicious food display" 
          className="welcome-hero-image"
        />
        <div className="welcome-hero-overlay" />
        <div className="welcome-logo-container">
          <div className="logo-badge">
            🍕 QuickBite
          </div>
        </div>
      </div>
      
      <div className="welcome-content">
        <div>
          <h1 className="welcome-heading">Delicious food,<br />delivered fast.</h1>
          <p className="welcome-desc">
            Discover your favorite meals from local restaurants.
          </p>
        </div>
        
        <div className="welcome-buttons">
          <button 
            className="btn btn-primary" 
            onClick={onGetStarted}
          >
            Get Started
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={onLogin}
          >
            Log in
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
