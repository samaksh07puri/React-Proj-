import { useState, useEffect } from 'react';
import { updateUser } from '../api';
import '../App';


export default function EditUser({ user, onClose, onUpdate }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [age, setAge] = useState(user.age);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUser(user.id, { name, email, age });
      onUpdate(); // Refresh the list in parent
      onClose();  // Close the edit form
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', marginTop: '1rem' }}>
      <h3>Edit User</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit">Update</button>
        <button type="button" onClick={onClose} style={{ marginLeft: '0.5rem' }}>Cancel</button>
      </form>
    </div>
  );
}
