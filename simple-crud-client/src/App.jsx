import { useEffect, useState } from 'react';
import './App.css';
import Users from './Components/Users';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); // loading state

  useEffect(() => {
    fetch('http://localhost:4000/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching users:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <Users users={users}></Users>
    </div>
  );
}

export default App;
