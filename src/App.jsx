import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import EditModal from "./components/EditModal";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const addUser = (user) => {
    const newUser = {
      id: uuidv4(),
      ...user,
    };
console.log(addUser)
    setUsers([...users, newUser]);
  };

  const updateUser = (updatedUser) => {
    setUsers(
      users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );

    setEditingUser(null);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-center text-3xl font-bold">
          User Manager
        </h1>

        <UserForm addUser={addUser} />

        <UserList
          users={users}
          onEdit={setEditingUser}
          onDelete={deleteUser}
        />

        {editingUser && (
          <EditModal
            user={editingUser}
            onUpdate={updateUser}
            onClose={() => setEditingUser(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;