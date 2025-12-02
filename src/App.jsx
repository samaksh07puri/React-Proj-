import { useState } from "react";
import AddUser from "./components/AddUser";
import EditUser from "./components/EditUser";
import UserList from "./components/UserList";

export default function App() {
  const [page, setPage] = useState("list");
  const [editUserData, setEditUserData] = useState(null);
  const [refresh, setRefresh] = useState(0);

  const goToList = () => setPage("list");
  const goToAdd = () => setPage("add");
  const goToEdit = (user) => {
    setEditUserData(user);
    setPage("edit");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-6">
        {page === "list" && <UserList onAdd={goToAdd} onEdit={goToEdit} refresh={refresh} />}
        {page === "add" && <AddUser onDone={() => { goToList(); setRefresh(refresh + 1); }} />}
        {page === "edit" && (
          <EditUser user={editUserData} onDone={() => { goToList(); setRefresh(refresh + 1); }} />
        )}
      </div>
    </div>
  );
}
