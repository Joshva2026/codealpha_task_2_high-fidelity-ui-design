import React, { useState, useEffect, useRef } from 'react';
import TopAppBar from '../components/TopAppBar';
import { SearchIcon, MarkerIcon, StarIcon } from '../components/Icons';

const RECENT_SEARCHES = ['Pizza', 'Burger', 'Chicken Biryani'];
const POPULAR_SEARCHES = ['Pizza', 'Biryani', 'Burger'];

const SearchScreen = ({ onBack, onRestaurantClick, restaurants }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus search input on mount
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const filtered = restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.category.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query, restaurants]);

  const handleTagClick = (tagName) => {
    setQuery(tagName);
  };

  return (
    <div className="search-screen">
      <TopAppBar title="Search" onBack={onBack} />

      {/* Search Input Bar */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <span className="search-icon-left">
            <SearchIcon size={18} />
          </span>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search food or restaurants"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {!query ? (
        <>
          {/* Recent Searches */}
          <div className="search-section">
            <h3 className="search-section-title">Recent Searches</h3>
            <div className="search-tags">
              {RECENT_SEARCHES.map((search, i) => (
                <button
                  key={i}
                  className="search-tag-chip"
                  onClick={() => handleTagClick(search)}
                >
                  🔍 {search}
                </button>
              ))}
            </div>
          </div>

          {/* Popular Searches */}
          <div className="search-section">
            <h3 className="search-section-title">Popular Searches</h3>
            <div className="search-tags">
              {POPULAR_SEARCHES.map((search, i) => (
                <button
                  key={i}
                  className="search-tag-chip"
                  onClick={() => handleTagClick(search)}
                >
                  🔥 {search}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Search Results List */
        <div className="search-results-list">
          <h3 className="search-section-title">Results ({results.length})</h3>
          
          {results.length > 0 ? (
            results.map((res) => (
              <div 
                key={res.id} 
                className="food-card" 
                onClick={() => onRestaurantClick(res)}
                style={{ cursor: 'pointer', padding: '12px' }}
              >
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <h4 className="food-card-name" style={{ margin: 0 }}>{res.name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <span>{res.category}</span>
                    <span>•</span>
                    <span>{res.deliveryTime}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="rating-badge">
                    <StarIcon color="#FFFFFF" size={10} filled={true} />
                    <span>{res.rating}</span>
                  </div>
                  <img 
                    src={res.image} 
                    alt={res.name} 
                    style={{ width: 44, height: 44, borderRadius: '8px', objectFit: 'cover' }} 
                  />
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-secondary)' }}>
              No restaurants or dishes found matching "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchScreen;
