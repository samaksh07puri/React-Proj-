import { useState, useEffect } from "react";
import { getUsers, addUser, updateUser, deleteUser } from "./api";
import "./App.css";

export default function App() {
  const [mode, setMode] = useState("list");
  const [users, setUsers] = useState([]);
  const [editUserData, setEditUserData] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", age: "" });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const handleAddUser = async () => {
    await addUser(form);
    setForm({ name: "", email: "", age: "" });
    loadUsers();
    setMode("list");
  };

  const handleUpdateUser = async () => {
    await updateUser(editUserData.id, form);
    setForm({ name: "", email: "", age: "" });
    loadUsers();
    setMode("list");
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  const startEdit = (user) => {
    setEditUserData(user);
    setForm({ name: user.name, email: user.email, age: user.age });
    setMode("edit");
  };

  return (
    <div className="page-container">
      {mode === "list" && (
        <>
          <div className="top-bar">
            <input placeholder="Name" disabled />
            <input placeholder="Email" disabled />
            <input placeholder="Age" disabled />
            <button className="add-btn" onClick={() => setMode("add")}>
              Add User
            </button>
          </div>

          <h1>User List</h1>

          <div className="cards-container">
            {users.map((user) => (
              <div className="user-card" key={user.id}>
                <div className="user-info">
                  <p><strong>ID:</strong> {user.id}</p>
                  <p><strong>Name:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Age:</strong> {user.age}</p>
                </div>

                <div className="btn-group">
                  <button className="edit-btn" onClick={() => startEdit(user)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(user.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {mode === "add" && (
        <div className="form-container">
          <h1>Add User</h1>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />

          <button onClick={handleAddUser}>Save</button>
          <button className="cancel-btn" onClick={() => setMode("list")}>Cancel</button>
        </div>
      )}

      {mode === "edit" && (
        <div className="form-container">
          <h1>Edit User</h1>

          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="number"
            placeholder="Age"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />

          <button onClick={handleUpdateUser}>Update</button>
          <button className="cancel-btn" onClick={() => setMode("list")}>Cancel</button>
        </div>
      )}
    </div>
  );
}
