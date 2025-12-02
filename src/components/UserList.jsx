import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api";

export default function UserList({ onAdd, onEdit, refresh }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    load();
  }, [refresh]);

  const load = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">User List</h1>

      <button
        onClick={onAdd}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-full"
      >
        ➕ Add User
      </button>

      <div className="space-y-4">
        {users.map((u) => (
          <div key={u.id} className="p-4 bg-gray-100 rounded-lg shadow">
            <p><b>Name:</b> {u.name}</p>
            <p><b>Email:</b> {u.email}</p>
            <p><b>Age:</b> {u.age}</p>

            <div className="flex gap-2 mt-3">
              {/* Edit button in Yellow */}
              <button
                onClick={() => onEdit(u)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Edit
              </button>

              {/* Delete button in Red */}
              <button
                onClick={() => deleteUser(u.id).then(load)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
