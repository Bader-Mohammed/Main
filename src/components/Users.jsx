import React, { useEffect, useState } from 'react';

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);


  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching users:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h3>Loading...</h3>;
  }

  
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>User List</h1>
      <input
        type="text"
        placeholder="Search Name"
        onChange={handleSearch}
        value={search}
    
      />
      <ul>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((u) => (
            <li key={u.id}>
              <b>{u.name}</b> — {u.email} — Age: {u.age ?? 'N/A'}
            </li>
          ))
        ) : (
          <li>No users found.</li>
        )}
      </ul>
    </div>
  );
}

export default Users;
