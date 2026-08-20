import React from 'react';
import { StarIcon, ClockIcon } from './Icons';

const RestaurantCard = ({ restaurant, onClick }) => {
  const { name, rating, deliveryTime, category, deliveryInfo, image } = restaurant;

  return (
    <article className="restaurant-card" onClick={onClick}>
      <div className="restaurant-card-img-wrapper">
        <img 
          src={image} 
          alt={name} 
          className="restaurant-card-img" 
          loading="lazy" 
        />
        <div className="restaurant-card-info-badge">
          {deliveryInfo}
        </div>
      </div>
      <div className="restaurant-card-details">
        <div className="restaurant-card-top-row">
          <h3 className="restaurant-card-name">{name}</h3>
          <div className="rating-badge">
            <StarIcon color="#FFFFFF" size={12} filled={true} />
            <span>{rating}</span>
          </div>
        </div>
        <div className="restaurant-card-meta">
          <span>{category}</span>
          <span className="restaurant-card-divider"></span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ClockIcon color="var(--text-secondary)" size={14} />
            <span>{deliveryTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default RestaurantCard;
