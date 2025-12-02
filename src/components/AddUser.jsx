import { useState } from "react";
import { addUser } from "../api";

export default function AddUser({ onDone }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await addUser({ name, email, age });
    onDone();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-center">Add User</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button className="w-full p-2 bg-blue-600 text-white rounded">Save</button>
      </form>
    </div>
  );
}
