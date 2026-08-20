import React, { useState, useEffect } from 'react';
import WelcomeScreen from './screens/WelcomeScreen';
import LocationScreen from './screens/LocationScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import RestaurantDetailsScreen from './screens/RestaurantDetailsScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import OrderConfirmationScreen from './screens/OrderConfirmationScreen';
import OrderTrackingScreen from './screens/OrderTrackingScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';

const MOCK_RESTAURANTS = [
  {
    id: 'pizza-house',
    name: 'Pizza House',
    rating: '4.5',
    deliveryTime: '25–30 min',
    category: 'Italian • Pizza',
    deliveryInfo: 'Free Delivery',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'burger-point',
    name: 'Burger Point',
    rating: '4.3',
    deliveryTime: '20–25 min',
    category: 'Fast Food • Burger',
    deliveryInfo: 'Free Delivery',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'szechuan-express',
    name: 'Szechuan Express',
    rating: '4.2',
    deliveryTime: '30–35 min',
    category: 'Chinese • Noodles',
    deliveryInfo: '₹20 Delivery',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80'
  }
];

const DEFAULT_CART_ITEMS = [
  {
    id: 'pizza-margherita',
    name: 'Pizza Margherita',
    price: 249,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'chicken-pizza',
    name: 'Chicken Pizza',
    price: 299,
    quantity: 1,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80'
  }
];

const SIDEBAR_SCREENS = [
  { id: 'welcome', name: '01 Welcome', desc: 'Onboarding screen' },
  { id: 'location', name: '02 Location', desc: 'Delivery address entry' },
  { id: 'home', name: '03 Home', desc: 'Food discovery dashboard' },
  { id: 'search', name: '04 Search', desc: 'Real-time query filters' },
  { id: 'details', name: '05 Restaurant Details', desc: 'Pizza House menu' },
  { id: 'cart', name: '06 Cart', desc: 'Items checkout list' },
  { id: 'checkout', name: '07 Checkout', desc: 'Payment details selector' },
  { id: 'confirm', name: '08 Order Confirmed', desc: 'Order success state' },
  { id: 'tracking', name: '09 Order Tracking', desc: 'Live vector map progress' },
  { id: 'profile', name: '10 Profile', desc: 'User profile dashboard' }
];

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [cart, setCart] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [address, setAddress] = useState('123 Main Street, Bangalore');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRestaurant, setSelectedRestaurant] = useState(MOCK_RESTAURANTS[0]);
  const [orderId, setOrderId] = useState('#QB12345');
  
  // Toast state
  const [toast, setToast] = useState({ visible: false, message: '' });

  // Developer easter egg keyboard listener (Shift + D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        setIsSidebarOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (message) => {
    setToast({ visible: true, message });
  };

  const hideToast = () => {
    setToast({ visible: false, message: '' });
  };

  // Add item to cart
  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find(i => i.id === item.id);
      if (existing) {
        return prevCart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
    showToast(`${item.name} added to cart!`);
  };

  // Increase item quantity
  const handleIncreaseQty = (itemId) => {
    setCart(prevCart => 
      prevCart.map(i => i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i)
    );
  };

  // Decrease item quantity
  const handleDecreaseQty = (itemId) => {
    setCart((prevCart) => {
      const existing = prevCart.find(i => i.id === itemId);
      if (existing.quantity === 1) {
        const item = prevCart.find(i => i.id === itemId);
        showToast(`${item.name} removed from cart`);
        return prevCart.filter(i => i.id !== itemId);
      }
      return prevCart.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
    });
  };

  // Switch screens directly from sidebar panel (injecting data if screen is cart/checkout/etc.)
  const handleSidebarSelect = (screenId) => {
    setCurrentScreen(screenId);
    
    // Inject mock state if reviewing specific items directly, so they are not empty
    if (screenId === 'cart' || screenId === 'checkout' || screenId === 'confirm') {
      if (cart.length === 0) {
        setCart(DEFAULT_CART_ITEMS);
      }
    }
  };

  // Natural App flow actions
  const handleGetStarted = () => {
    setCurrentScreen('location');
  };

  const handleLogin = () => {
    setCurrentScreen('home');
    showToast('Welcome back, John Doe!');
  };

  const handleLocationSubmit = (enteredAddress) => {
    setAddress(enteredAddress);
    setCurrentScreen('home');
  };

  const handlePlaceOrder = () => {
    const randomOrderId = `#QB${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderId(randomOrderId);
    setCurrentScreen('confirm');
  };

  const handleBackToHomeAndResetCart = () => {
    setCart([]);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setCart([]);
    setCurrentScreen('welcome');
    showToast('Logged out successfully');
  };

  // Helper to render the correct active screen inside the phone viewport
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return (
          <WelcomeScreen 
            onGetStarted={handleGetStarted} 
            onLogin={handleLogin} 
          />
        );
      case 'location':
        return (
          <LocationScreen 
            onBack={() => setCurrentScreen('welcome')} 
            onContinue={handleLocationSubmit}
            address={address}
            setAddress={setAddress}
          />
        );
      case 'home':
        return (
          <HomeScreen 
            address={address}
            onLocationClick={() => setCurrentScreen('location')}
            onSearchClick={() => setCurrentScreen('search')}
            onRestaurantClick={(restaurant) => {
              setSelectedRestaurant(restaurant);
              setCurrentScreen('details');
            }}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            restaurants={MOCK_RESTAURANTS}
          />
        );
      case 'search':
        return (
          <SearchScreen 
            onBack={() => setCurrentScreen('home')}
            onRestaurantClick={(restaurant) => {
              setSelectedRestaurant(restaurant);
              setCurrentScreen('details');
            }}
            restaurants={MOCK_RESTAURANTS}
          />
        );
      case 'details':
        return (
          <RestaurantDetailsScreen 
            restaurant={selectedRestaurant}
            cart={cart}
            onBack={() => setCurrentScreen('home')}
            onAddToCart={handleAddToCart}
            onIncreaseQty={handleIncreaseQty}
            onDecreaseQty={handleDecreaseQty}
            onViewCart={() => setCurrentScreen('cart')}
          />
        );
      case 'cart':
        return (
          <CartScreen 
            cart={cart}
            onBack={() => setCurrentScreen('details')}
            onIncreaseQty={handleIncreaseQty}
            onDecreaseQty={handleDecreaseQty}
            onProceedToCheckout={() => setCurrentScreen('checkout')}
            onBrowseFood={() => setCurrentScreen('home')}
          />
        );
      case 'checkout':
        return (
          <CheckoutScreen 
            cart={cart}
            address={address}
            onChangeAddress={() => setCurrentScreen('location')}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            onBack={() => setCurrentScreen('cart')}
            onPlaceOrder={handlePlaceOrder}
          />
        );
      case 'confirm':
        return (
          <OrderConfirmationScreen 
            orderId={orderId}
            onTrackOrder={() => setCurrentScreen('tracking')}
            onBackToHome={handleBackToHomeAndResetCart}
          />
        );
      case 'tracking':
        return (
          <OrderTrackingScreen 
            onBack={() => setCurrentScreen('home')} 
          />
        );
      case 'profile':
        return (
          <ProfileScreen 
            onLogout={handleLogout}
            onBackToHome={() => setCurrentScreen('home')}
            onSelectMenu={(menuId) => showToast(`Opening ${menuId} details...`)}
          />
        );
      default:
        return <WelcomeScreen onGetStarted={handleGetStarted} onLogin={handleLogin} />;
    }
  };

  // Determine if bottom navigation should be visible on the current screen
  const isBottomNavVisible = ['home', 'search', 'cart', 'profile'].includes(currentScreen);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Sidebar Control Panel (For Reviewing Tasks) - Collapsed and hidden by default */}
      <aside className={`demo-sidebar ${isSidebarOpen ? 'open' : 'collapsed'}`}>
        <header className="sidebar-header">
          <h1 className="sidebar-logo">🍔 QuickBite</h1>
          <span className="sidebar-tagline">High-Fidelity UI Design • Task 2</span>
        </header>
        
        <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5, color: '#94a3b8', marginBottom: 12 }}>
          Grading Screens Selector
        </h3>
        
        <div className="screen-list">
          {SIDEBAR_SCREENS.map((scr) => (
            <button
              key={scr.id}
              className={`screen-item ${currentScreen === scr.id ? 'active' : ''}`}
              onClick={() => handleSidebarSelect(scr.id)}
            >
              <span className="screen-number">
                {scr.name.split(' ')[0]}
              </span>
              <div style={{ flex: 1 }}>
                <div className="screen-name">{scr.name.replace(/^\d+\s+/, '')}</div>
                <div style={{ fontSize: 10, color: currentScreen === scr.id ? '#ffd8c7' : '#94a3b8', marginTop: 1 }}>
                  {scr.desc}
                </div>
              </div>
            </button>
          ))}
        </div>
        
        <footer className="sidebar-footer">
          <div>Viewport: 390 × 844 (Mobile CSS)</div>
          <div>CodeAlpha UI/UX Internship</div>
        </footer>
      </aside>

      {/* Center Phone Mockup Wrapper with Responsive Scaling to prevent cropping */}
      <div className="phone-scaler">
        {/* Main Interactive Phone Mockup */}
        <main className="phone-shell">
          {/* Hardware side buttons (Clicking Power/Volume buttons toggles Developer Menu!) */}
          <div className="phone-physical-button vol-up" onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ cursor: 'pointer' }} title="Toggle dev options" />
          <div className="phone-physical-button vol-down" onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ cursor: 'pointer' }} title="Toggle dev options" />
          <div className="phone-physical-button power" onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ cursor: 'pointer' }} title="Toggle dev options" />

          {/* Bottom Edge Perspective Lip for USB-C & speaker grilles */}
          <div className="phone-bottom-edge">
            <div className="phone-speaker-holes left">
              <span />
              <span />
              <span />
            </div>
            <div className="phone-charging-port" />
            <div className="phone-speaker-holes right">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="phone-screen">
            {/* Glass Screen Reflection Overlay */}
            <div className="phone-glass-reflection" />

            {/* Phone Notch / Dynamic Island (Double-Clicking notch toggles Developer Menu!) */}
            <div 
              className="phone-notch"
              onDoubleClick={() => setIsSidebarOpen(!isSidebarOpen)}
              style={{ cursor: 'pointer' }}
              title="Double click to toggle grading selector"
            >
              <div className="phone-camera" />
              <div className="phone-sensor" />
              <div className="phone-speaker" />
            </div>
            
            {/* Phone Status Bar */}
            <div className="phone-status-bar">
              <span>12:30</span>
              <div className="status-bar-icons">
                <span>📶</span>
                <span>🔋 92%</span>
              </div>
            </div>

            {/* Dynamic Toast notifications */}
            <Toast 
              message={toast.message} 
              visible={toast.visible} 
              onClose={hideToast} 
            />

            {/* Screen Content Viewport */}
            <div className="screen-viewport">
              {renderScreen()}
            </div>

            {/* App Bottom Navigation */}
            {isBottomNavVisible && (
              <BottomNav 
                activeTab={currentScreen} 
                onTabSelect={(tabId) => setCurrentScreen(tabId)} 
                cartCount={cartCount}
              />
            )}

            {/* iOS Home Indicator Bar */}
            <div className="phone-home-indicator" />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
