import { useEffect, useState } from 'react';
import { getUsers, deleteUser } from '../api';
import EditUser from './EditUser';
import '../App';

export default function UserList({ refreshKey }) {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleCloseEdit = () => {
    setEditingUser(null);
    fetchUsers(); 
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshKey]);

  return (
    <div className="user-list-container">
      <h2>User List</h2>

      {users.map(u => (
        <div key={u.id} className="user-card">
          <div className="user-details">
            <p><strong>ID:</strong> {u.id}</p>
            <p><strong>Name:</strong> {u.name}</p>
            <p><strong>Email:</strong> {u.email}</p>
            <p><strong>Age:</strong> {u.age}</p>
          </div>
          <div className="user-actions">
            <button onClick={() => handleEdit(u)}>Edit</button>
            <button onClick={() => handleDelete(u.id)}>Delete</button>
          </div>
        </div>
      ))}

      {/* Edit Form */}
      {editingUser && (
        <EditUser
          user={editingUser}
          onClose={handleCloseEdit}
          onUpdate={fetchUsers}
        />
      )}
    </div>
  );
}
