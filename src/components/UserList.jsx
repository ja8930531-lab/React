function UserList({ users, onEdit, onDelete }) {
  if (users.length === 0) {
    return (
      <div className="rounded-lg bg-white p-6 text-center shadow">
        No users added yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div
          key={user.id}
          className="flex items-center justify-between rounded-lg bg-white p-4 shadow"
        >
          <div>
            <h2 className="font-semibold">
              {user.username}
            </h2>

            <p className="text-gray-600">
              {user.email}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(user)}
              className="rounded-md bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(user.id)}
              className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserList;