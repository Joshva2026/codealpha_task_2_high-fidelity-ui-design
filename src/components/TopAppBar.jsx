import React from 'react';
import { BackIcon } from './Icons';

const TopAppBar = ({ title, onBack, rightAction }) => {
  return (
    <header className="app-header">
      {onBack ? (
        <button className="btn-icon" onClick={onBack} aria-label="Go back">
          <BackIcon size={20} />
        </button>
      ) : (
        <div style={{ width: 44 }} />
      )}
      
      <h2 className="app-header-title">{title}</h2>
      
      {rightAction ? (
        <div className="app-header-right">{rightAction}</div>
      ) : (
        <div style={{ width: 44 }} />
      )}
    </header>
  );
};

export default TopAppBar;
