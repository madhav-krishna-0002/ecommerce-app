import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function ProfilePage() {
  const { profile, updateProfile, cart, wishlist } = useStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const initials = profile.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="profile-page">
      <div className="profile-header-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-header-info">
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
          <div className="profile-stats">
            <div className="pstat"><span>{cart.length}</span><label>In Cart</label></div>
            <div className="pstat"><span>{wishlist.length}</span><label>Wishlisted</label></div>
            <div className="pstat"><span>12</span><label>Orders</label></div>
          </div>
        </div>
      </div>

      {saved && <div className="save-toast">Profile updated successfully!</div>}

      <div className="profile-card">
        <div className="profile-card-header">
          <h3>Personal Information</h3>
          <button className="edit-btn" onClick={() => editing ? handleSave() : setEditing(true)}>
            {editing ? 'Save' : 'Edit'}
          </button>
        </div>

        <div className="profile-fields">
          {[
            { label: 'Full Name', field: 'name', type: 'text', icon: '👤' },
            { label: 'Email Address', field: 'email', type: 'email', icon: '✉️' },
            { label: 'Phone Number', field: 'phone', type: 'tel', icon: '📞' },
            { label: 'Delivery Address', field: 'address', type: 'text', icon: '📍' },
          ].map(({ label, field, type, icon }) => (
            <div key={field} className="profile-field">
              <label>{icon} {label}</label>
              {editing ? (
                <input
                  type={type}
                  value={form[field]}
                  onChange={set(field)}
                  className="profile-input"
                />
              ) : (
                <p className="profile-value">{profile[field]}</p>
              )}
            </div>
          ))}
        </div>

        {editing && (
          <div className="profile-actions">
            <button className="btn-primary" onClick={handleSave}>Save Changes</button>
            <button className="btn-outline" onClick={() => { setEditing(false); setForm(profile); }}>Cancel</button>
          </div>
        )}
      </div>

      <div className="profile-card">
        <h3>Account</h3>
        <div className="account-options">
          {[
            { icon: '📦', label: 'My Orders', sub: '12 orders placed' },
            { icon: '🔔', label: 'Notifications', sub: 'Manage alerts' },
            { icon: '🔒', label: 'Privacy & Security', sub: 'Password and security' },
            { icon: '💳', label: 'Payment Methods', sub: 'Saved cards' },
          ].map(opt => (
            <button key={opt.label} className="account-option">
              <span className="opt-icon">{opt.icon}</span>
              <div>
                <p className="opt-label">{opt.label}</p>
                <p className="opt-sub">{opt.sub}</p>
              </div>
              <span className="opt-arrow">›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}