import React, { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setUsers(data.users); // store users in state
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Users and passwords</h1>

      <table className="border w-full">
        <thead>
          <tr className="border">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Username</th>
            <th className="p-2 border">Password (hashed)</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border">
              <td className="p-2 border">{u.id}</td>
              <td className="p-2 border">{u.username}</td>
              <td className="p-2 border">{u.password}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Users;
