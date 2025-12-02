import { useState } from 'react';
import { addUser } from '../api';
import '../App';


export default function AddUser({ onAdd }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newUser = await addUser({ name, email, age: parseInt(age) });
      console.log('User added:', newUser);
      setName('');
      setEmail('');
      setAge('');
      onAdd();
    } catch (err) {
      console.error('Error adding user:', err);
      alert('Failed to add user. Check backend connection.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
        required
      />
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        value={age}
        onChange={e => setAge(e.target.value)}
        placeholder="Age"
        type="number"
        required
      />
      <button type="submit">Add User</button>
    </form>
  );
}
