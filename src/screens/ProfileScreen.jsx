import React from 'react';
import TopAppBar from '../components/TopAppBar';
import { 
  ClockIcon, 
  MarkerIcon, 
  PaymentIcon, 
  HelpIcon, 
  InfoIcon, 
  SettingsIcon, 
  LogoutIcon,
  ChevronRight
} from '../components/Icons';

const ProfileScreen = ({ onLogout, onBackToHome, onSelectMenu }) => {
  const menuItems = [
    { id: 'orders', label: 'My Orders', icon: ClockIcon },
    { id: 'addresses', label: 'Saved Addresses', icon: MarkerIcon },
    { id: 'payments', label: 'Payment Methods', icon: PaymentIcon },
    { id: 'help', label: 'Help & Support', icon: HelpIcon },
    { id: 'about', label: 'About', icon: InfoIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon }
  ];

  return (
    <div className="profile-screen">
      <TopAppBar title="Profile" onBack={onBackToHome} />
      
      {/* Profile Info Header */}
      <div className="profile-header">
        <img 
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" 
          alt="John Doe Avatar" 
          className="profile-avatar"
        />
        <div className="profile-info">
          <h3 className="profile-name">John Doe</h3>
          <span className="profile-email">john@email.com</span>
        </div>
      </div>
      
      {/* Menu Options List */}
      <div className="profile-menu">
        {menuItems.map((item) => {
          const IconComp = item.icon;
          return (
            <div 
              key={item.id} 
              className="profile-menu-item"
              onClick={() => onSelectMenu(item.id)}
            >
              <div className="profile-menu-item-left">
                <IconComp className="profile-menu-item-icon" size={18} />
                <span>{item.label}</span>
              </div>
              <ChevronRight color="var(--text-secondary)" size={16} />
            </div>
          );
        })}
        
        {/* Logout Action */}
        <div 
          className="profile-menu-item logout"
          onClick={onLogout}
        >
          <div className="profile-menu-item-left">
            <LogoutIcon className="profile-menu-item-icon" size={18} />
            <span>Logout</span>
          </div>
          <ChevronRight color="var(--error)" size={16} />
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
