import React from 'react';
import { MenuIcon, BellIcon, SearchIcon, MarkerIcon } from '../components/Icons';
import RestaurantCard from '../components/RestaurantCard';

const CATEGORIES = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burger', name: 'Burger', emoji: '🍔' },
  { id: 'south-indian', name: 'South Indian', emoji: '🍛' },
  { id: 'chinese', name: 'Chinese', emoji: '🍜' },
  { id: 'dessert', name: 'Dessert', emoji: '🍰' }
];

const HomeScreen = ({ 
  address, 
  onLocationClick, 
  onSearchClick, 
  onRestaurantClick, 
  selectedCategory, 
  setSelectedCategory,
  restaurants 
}) => {

  const filteredRestaurants = selectedCategory === 'all' 
    ? restaurants 
    : restaurants.filter(r => r.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <div className="home-screen">
      {/* Home Header */}
      <div className="home-top-bar">
        <button className="btn-icon" style={{ border: 'none', background: 'none' }} aria-label="Menu">
          <MenuIcon size={22} color="var(--text-primary)" />
        </button>
        
        <div className="home-delivery-info" onClick={onLocationClick} style={{ cursor: 'pointer' }}>
          <span className="home-delivery-label">Deliver to</span>
          <div className="home-delivery-value">
            <MarkerIcon size={14} color="var(--primary)" />
            <span style={{ maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {address || 'Set Location'}
            </span>
          </div>
        </div>
        
        <button className="btn-icon" style={{ border: 'none', background: 'none', position: 'relative' }} aria-label="Notifications">
          <BellIcon size={22} color="var(--text-primary)" />
          <span className="nav-badge" style={{ top: 2, right: 2, width: 8, height: 8 }} />
        </button>
      </div>

      <div className="home-scroll-area">
        {/* Search trigger */}
        <div className="search-container" onClick={onSearchClick} style={{ cursor: 'pointer' }}>
          <div className="search-input-wrapper">
            <span className="search-icon-left">
              <SearchIcon size={18} />
            </span>
            <div 
              className="search-input" 
              style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)' }}
            >
              Search for food or restaurants
            </div>
          </div>
        </div>

        {/* Categories Chips */}
        <div className="categories-wrapper">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`category-chip ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <span className="category-emoji">{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Popular Near You */}
        <div className="section-header">
          <h2 className="section-title">Popular Near You</h2>
          <button className="section-link">See All</button>
        </div>

        <div className="restaurant-list">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => onRestaurantClick(restaurant)}
              />
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--text-secondary)' }}>
              No restaurants found matching this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
