import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import Spinner from './components/Spinner';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => {
          setUsers(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching users:', error);
          setLoading(false);
        });
    }, 2000);
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1 style={{ textAlign: 'center', marginBottom: 40 }}>User Profiles</h1>
      <UserList users={users} />
    </div>
  );
}

export default App;