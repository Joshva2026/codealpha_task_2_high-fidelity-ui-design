import React from 'react';
import { PlusIcon, MinusIcon } from './Icons';

const FoodCard = ({ item, quantity, onAdd, onIncrease, onDecrease }) => {
  const { name, price, description, image } = item;

  return (
    <div className="food-card">
      <div className="food-card-left">
        <h4 className="food-card-name">{name}</h4>
        <p className="food-card-desc">{description}</p>
        <span className="food-card-price">₹{price}</span>
      </div>
      
      <div className="food-card-right">
        <img 
          src={image} 
          alt={name} 
          className="food-card-img" 
          loading="lazy" 
        />
        
        <div className="food-card-action-container">
          {quantity === 0 ? (
            <button 
              className="food-card-add-btn" 
              onClick={() => onAdd(item)}
            >
              ADD
            </button>
          ) : (
            <div className="quantity-selector">
              <button 
                className="qty-btn" 
                onClick={() => onDecrease(item.id)}
                aria-label="Decrease quantity"
              >
                <MinusIcon color="#FFFFFF" size={12} />
              </button>
              <span className="qty-number">{quantity}</span>
              <button 
                className="qty-btn" 
                onClick={() => onIncrease(item.id)}
                aria-label="Increase quantity"
              >
                <PlusIcon color="#FFFFFF" size={12} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
