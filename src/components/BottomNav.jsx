import React from 'react';
import { HomeIcon, SearchIcon, CartIcon, ProfileIcon } from './Icons';

const BottomNav = ({ activeTab, onTabSelect, cartCount }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'search', label: 'Search', icon: SearchIcon },
    { id: 'cart', label: 'Cart', icon: CartIcon, badge: cartCount },
    { id: 'profile', label: 'Profile', icon: ProfileIcon }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onTabSelect(tab.id)}
            aria-label={tab.label}
          >
            <IconComponent 
              color={isActive ? 'var(--primary)' : 'var(--text-secondary)'} 
              size={22} 
            />
            <span>{tab.label}</span>
            {tab.badge > 0 && (
              <span className="nav-badge">{tab.badge}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
