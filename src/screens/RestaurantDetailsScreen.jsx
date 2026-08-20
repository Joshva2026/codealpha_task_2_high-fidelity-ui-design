import React, { useState } from 'react';
import { BackIcon, HeartIcon, StarIcon, ClockIcon } from '../components/Icons';
import FoodCard from '../components/FoodCard';

const RestaurantDetailsScreen = ({ 
  restaurant = {
    name: "Pizza House",
    rating: "4.5",
    deliveryTime: "25–30 min",
    category: "Italian • Pizza",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80"
  }, 
  cart, 
  onBack, 
  onAddToCart, 
  onIncreaseQty, 
  onDecreaseQty, 
  onViewCart 
}) => {
  const [isFavorite, setIsFavorite] = useState(false);

  // Default menu items for Pizza House
  const menuItems = [
    {
      id: 'pizza-margherita',
      name: 'Pizza Margherita',
      price: 249,
      description: 'Classic tomato sauce, fresh mozzarella, and aromatic basil leaves on a thin wood-fired crust.',
      image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'chicken-pizza',
      name: 'Chicken Pizza',
      price: 299,
      description: 'Tender grilled chicken pieces, red onions, bell peppers, and smoky barbecue sauce.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
    }
  ];

  // Helper to get item quantity from cart
  const getItemQuantity = (itemId) => {
    const cartItem = cart.find(i => i.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="details-screen">
      {/* Cover Image & Quick Actions */}
      <div className="details-cover">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="details-cover-img"
        />
        <div className="details-cover-overlay" />
        
        <button 
          className="btn-icon details-back-btn" 
          onClick={onBack}
          aria-label="Back to home"
        >
          <BackIcon size={18} />
        </button>
        
        <button 
          className="btn-icon details-fav-btn" 
          onClick={() => setIsFavorite(!isFavorite)}
          aria-label="Add to favorites"
        >
          <HeartIcon size={18} filled={isFavorite} color={isFavorite ? 'var(--primary)' : 'var(--text-primary)'} />
        </button>
      </div>

      {/* Restaurant Info Panel */}
      <div className="details-info-container">
        <h1 className="details-restaurant-name">{restaurant.name}</h1>
        <div className="details-meta-row">
          <div className="rating-badge" style={{ padding: '4px 10px', borderRadius: '8px' }}>
            <StarIcon color="#FFFFFF" size={14} filled={true} />
            <span style={{ fontSize: '13px', fontWeight: '700' }}>{restaurant.rating}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '14px', fontWeight: '500' }}>
            <ClockIcon size={16} />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{restaurant.category}</span>
        </div>
      </div>

      {/* Menu List */}
      <div className="food-list-container">
        <h3 className="section-title" style={{ marginBottom: 16 }}>Popular Items</h3>
        
        {menuItems.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            quantity={getItemQuantity(item.id)}
            onAdd={onAddToCart}
            onIncrease={onIncreaseQty}
            onDecrease={onDecreaseQty}
          />
        ))}
      </div>

      {/* Sticky Bottom Cart Bar */}
      {cartItemsCount > 0 && (
        <div className="sticky-cart-bar" onClick={onViewCart}>
          <div className="sticky-cart-info">
            <span className="sticky-cart-items-count">{cartItemsCount} {cartItemsCount === 1 ? 'item' : 'items'} added</span>
            <span className="sticky-cart-total">₹{cartTotal}</span>
          </div>
          <div className="sticky-cart-action">
            View Cart <span>➜</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantDetailsScreen;
