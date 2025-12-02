import { useState } from "react";
import { updateUser } from "../api";

export default function EditUser({ user, onDone }) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [age, setAge] = useState(user?.age || "");

  const submit = async (e) => {
    e.preventDefault();
    await updateUser(user.id, { name, email, age });
    onDone();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-center">Edit User</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 border rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button className="w-full p-2 bg-green-600 text-white rounded">Update</button>
      </form>
    </div>
  );
}
