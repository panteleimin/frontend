import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { User } from 'lucide-react';

const getUserId = (u) => u?.id ?? u?.userId ?? u?._id ?? null;

const isValidId = (val) => {
  if (val === null || val === undefined || val === '' || val === 'undefined') return false;
  const num = Number(val);
  return Number.isFinite(num) && num > 0;
};

export default function AllUsers({ search }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('/api/users', { params: search ? { search } : {} })
      .then(res => setUsers(Array.isArray(res.data) ? res.data : []))
      .catch(err => console.error(err));
  }, [search]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Users</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {users.length === 0 ? (
          <h3>No users found</h3>
        ) : (
          users.map(u => {
            const userId = getUserId(u);
            const validId = isValidId(userId);

            return (
              <div key={validId ? userId : u.email || u.name} className="model-card">
                <h3 style={{ margin: '0 0 10px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {u.name}
                </h3>
                <div style={{ padding: '20px' }}>
                  {u.icon ? (
                    <img
                      src={u.icon}
                      alt="Аватар"
                      style={{ width: '220px', height: '220px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{ width: '220px', height: '220px', borderRadius: '50%', background: '#999999' }}>
                      <User size='100%' strokeWidth={0.1} fill='white' />
                    </div>
                  )}
                </div>
                {validId && (
                  <Link to={`/user/${userId}`}>
                    <button style={{ width: '100%', background: '#3b82f6', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                      View user
                    </button>
                  </Link>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}