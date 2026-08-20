import React, { useEffect } from 'react';
import { SuccessIcon } from './Icons';

const Toast = ({ message, visible, duration = 2000, onClose }) => {
  useEffect(() => {
    if (visible && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onClose]);

  if (!visible) return null;

  return (
    <div className="toast-message">
      <span className="toast-icon">
        <SuccessIcon size={16} color="var(--accent)" />
      </span>
      <span>{message}</span>
    </div>
  );
};

export default Toast;
