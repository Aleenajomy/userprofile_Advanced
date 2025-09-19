import React from 'react';
import { FaHeart, FaEdit, FaTrash, FaEnvelope, FaPhone, FaGlobe} from "react-icons/fa";
import './UserCard.css';

export default function UserCard({ user }) {
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(user.username)}&mood=happy`;

  return (
    <div className="card">
        <div className="avatar-container">
          <img className="avatar" src={avatarUrl} alt={user.username} />
        </div>
        <div className="contact-info">
          <h3 className="name">{user.name}</h3>
          <ul className="contact-list">
            <li className="contact-item">
                <span className="icon"><FaEnvelope /></span>
                <span>{user.email}</span>
            </li>
            <li className="contact-item">
                <span className="icon"><FaPhone /></span>
                <span>{user.phone}</span>
            </li>
            <li className="contact-item">
                <span className="icon"><FaGlobe /></span>
                <span>{user.website}</span>
            </li>
          </ul>
        </div>
      
      <div className="actions">
        <div className='like-container'>
            <FaHeart className="action-btn like" />
        </div>
        <div className='edit-container'>
            <FaEdit className="action-btn edit" />
        </div>
        <div className='delete-container'>
        <FaTrash className="action-btn delete" />
        </div>
      </div>
    </div>
  );
}