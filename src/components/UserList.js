import React from 'react';
import UserCard from './UserCard';
import './UserCard.css';

export default function UserList({ users }) {
  return (
    <div className="users-grid">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
