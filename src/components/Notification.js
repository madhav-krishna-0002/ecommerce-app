import React from 'react';
import { useStore } from '../context/StoreContext';

export default function Notification() {
  const { notification } = useStore();
  if (!notification) return null;
  return (
    <div className={`notification ${notification.type === 'cart' ? 'notif-cart' : 'notif-wish'}`}>
      <span>{notification.type === 'cart' ? '🛒' : '♡'}</span>
      {notification.msg}
    </div>
  );
}
