import React from 'react';
import TopAppBar from '../components/TopAppBar';
import { PlusIcon, MinusIcon } from '../components/Icons';

const CartScreen = ({ 
  cart, 
  onBack, 
  onIncreaseQty, 
  onDecreaseQty, 
  onProceedToCheckout,
  onBrowseFood 
}) => {
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const itemTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 40;
  const grandTotal = itemTotal + deliveryFee;

  return (
    <div className="cart-screen">
      <TopAppBar title="Your Cart" onBack={onBack} />
      
      {cartItemsCount === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">🛒</div>
          <h3 className="empty-state-title">Your cart is empty</h3>
          <p className="empty-state-desc">
            Add delicious dishes from local restaurants to start your order.
          </p>
          <button className="btn btn-primary" onClick={onBrowseFood}>
            Browse Restaurants
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item-row">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="cart-item-img"
                />
                
                <div className="cart-item-info">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <span className="cart-item-price">₹{item.price * item.quantity}</span>
                </div>
                
                <div className="cart-item-action">
                  <div className="quantity-selector">
                    <button 
                      className="qty-btn" 
                      onClick={() => onDecreaseQty(item.id)}
                      aria-label="Decrease quantity"
                    >
                      <MinusIcon color="#FFFFFF" size={10} />
                    </button>
                    <span className="qty-number" style={{ fontSize: '11px' }}>{item.quantity}</span>
                    <button 
                      className="qty-btn" 
                      onClick={() => onIncreaseQty(item.id)}
                      aria-label="Increase quantity"
                    >
                      <PlusIcon color="#FFFFFF" size={10} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Bill Details */}
            <div className="bill-card">
              <h3 className="bill-title">Bill Details</h3>
              
              <div className="bill-row">
                <span>Item Total</span>
                <span>₹{itemTotal}</span>
              </div>
              
              <div className="bill-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              
              <div className="bill-row total">
                <span>Total to Pay</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>
          </div>
          
          <div className="cart-footer-btn">
            <button className="btn btn-primary" onClick={onProceedToCheckout}>
              Proceed to Checkout (₹{grandTotal})
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartScreen;
