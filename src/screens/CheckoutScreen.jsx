import React from 'react';
import TopAppBar from '../components/TopAppBar';

const PAYMENT_OPTIONS = [
  { id: 'cod', name: 'Cash on Delivery', emoji: '💵' },
  { id: 'upi', name: 'UPI (GPay / PhonePe)', emoji: '📱' },
  { id: 'card', name: 'Credit / Debit Card', emoji: '💳' }
];

const CheckoutScreen = ({
  cart,
  address,
  onChangeAddress,
  paymentMethod,
  setPaymentMethod,
  onBack,
  onPlaceOrder
}) => {
  const itemTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 40;
  const grandTotal = itemTotal + deliveryFee;

  const handlePlaceOrder = () => {
    onPlaceOrder();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TopAppBar title="Checkout" onBack={onBack} />
      
      <div className="checkout-screen">
        <div>
          {/* Delivery Address Section */}
          <h3 className="checkout-section-title">Delivery Address</h3>
          <div className="address-card">
            <div className="address-card-info">
              <span className="address-card-icon">🏠</span>
              <div>
                <h4 className="address-card-title">Home</h4>
                <p className="address-card-value">{address || 'No address set'}</p>
              </div>
            </div>
            <button className="address-card-change" onClick={onChangeAddress}>
              Change
            </button>
          </div>

          {/* Payment Method Section */}
          <h3 className="checkout-section-title">Payment Method</h3>
          <div className="payment-methods">
            {PAYMENT_OPTIONS.map((option) => (
              <div
                key={option.id}
                className={`payment-option ${paymentMethod === option.id ? 'selected' : ''}`}
                onClick={() => setPaymentMethod(option.id)}
              >
                <div className="payment-option-left">
                  <span className="payment-option-icon">{option.emoji}</span>
                  <span className="payment-option-name">{option.name}</span>
                </div>
                <div className="payment-radio" />
              </div>
            ))}
          </div>

          {/* Order Summary Section */}
          <h3 className="checkout-section-title">Order Summary</h3>
          <div className="bill-card" style={{ margin: 0, boxShadow: 'none' }}>
            <div className="bill-row">
              <span>Item Total</span>
              <span>₹{itemTotal}</span>
            </div>
            <div className="bill-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="bill-row total">
              <span>Total Amount</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>
        </div>

        <button 
          className="btn btn-primary" 
          onClick={handlePlaceOrder}
          style={{ marginTop: 24 }}
        >
          Place Order (₹{grandTotal})
        </button>
      </div>
    </div>
  );
};

export default CheckoutScreen;
