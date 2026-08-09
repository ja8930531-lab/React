import { useState } from "react";

function UserForm({ addUser }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !email.trim()) return;

    addUser({ username, email });

    setUsername("");
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-lg bg-white p-6 shadow"
    >
      <div className="mb-4">
        <label className="mb-2 block font-medium">
          Username
        </label>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full rounded-md border p-3 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter username"
        />
      </div>

      <div className="mb-4">
        <label className="mb-2 block font-medium">
          Email
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border p-3 outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter email"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-blue-600 p-3 text-white hover:bg-blue-700"
      >
        Add User
      </button>
    </form>
  );
}

export default UserForm;