"use client";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "@/app/(kambaz)/account/client";
import PeopleDetails from "@/app/(kambaz)/courses/[cid]/people/Details";
import type { User } from "@/app/(kambaz)/account/users/page";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const fetchUsers = async () => setUsers(await client.findAllUsers());
  const filterByRole = async (next: string) => {
    setRole(next);
    if (next) setUsers(await client.findUsersByRole(next));
    else await fetchUsers();
  };
  const filterByName = async (next: string) => {
    setName(next);
    if (next) setUsers(await client.findUsersByPartialName(next));
    else await fetchUsers();
  };
  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div id="wd-lab6-users">
      <h3 className="text-xl font-semibold">Users</h3>
      <div className="my-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          id="wd-lab6-create-user"
          className="flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          onClick={createUser}
        >
          <FaPlus /> Users
        </button>
        <select
          id="wd-lab6-select-role"
          value={role}
          onChange={(e) => filterByRole(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
        <input
          id="wd-lab6-filter-by-name"
          value={name}
          onChange={(e) => filterByName(e.target.value)}
          placeholder="Search people"
          className="rounded border border-neutral-300 px-2 py-1"
        />
      </div>
      {selected && (
        <PeopleDetails
          uid={selected}
          onClose={() => {
            setSelected(null);
            fetchUsers();
          }}
        />
      )}
      <table className="w-full max-w-2xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td
                className="wd-lab6-user-name cursor-pointer p-2 text-blue-700"
                onClick={() => setSelected(user._id)}
              >
                {user.firstName} {user.lastName}
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
