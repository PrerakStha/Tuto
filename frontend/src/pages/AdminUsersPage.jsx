import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { getUsers, updateUser, deleteUser } from "../api/user.api.js";
import UserFilters from "../components/admin/UserFilters.jsx";
import UsersTable from "../components/admin/UserTable.jsx";
import CreateUserForm from "../components/admin/CreateUserForm.jsx";

export default function AdminUsersPage() {
  const { user: me } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [refresh, setRefresh] = useState(0); // bump to reload the list
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // reload when the filters change (search waits until typing pauses)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      getUsers({ search: search.trim() || undefined, role: role || undefined })
        .then((data) => {
          setUsers(data);
          setError("");
        })
        .catch((err) =>
          setError(err.response?.data?.message || "Could not load users"),
        )
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timer);
  }, [search, role, refresh]);

  // put the updated user back into the list
  function replaceUser(updated) {
    setUsers((list) => list.map((u) => (u.id === updated.id ? updated : u)));
  }

  async function handleUpdate(user, changes, message) {
    setError("");
    setNotice("");
    try {
      replaceUser(await updateUser(user.id, changes));
      setNotice(message);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update user");
    }
  }

  function handleRoleChange(user, newRole) {
    handleUpdate(user, { role: newRole }, `${user.name} is now a ${newRole}`);
  }

  function handleToggleActive(user) {
    handleUpdate(
      user,
      { isActive: !user.isActive },
      user.isActive ? `${user.name} was suspended` : `${user.name} was activated`,
    );
  }

  async function handleDelete(user) {
    const ok = window.confirm(
      `Delete ${user.name}? Their profile picture and availability slots will be removed too.`,
    );
    if (!ok) return;

    setError("");
    setNotice("");
    try {
      await deleteUser(user.id);
      setUsers((list) => list.filter((u) => u.id !== user.id));
      setNotice(`${user.name} was deleted`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete user");
    }
  }

  function handleCreated() {
    setShowForm(false);
    setNotice("User created");
    setRefresh((n) => n + 1);
  }

  return (
    <div className="page page-wide">
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p className="muted">Manage accounts, roles and access.</p>
        </div>
        {!showForm && (
          <button className="btn-solid" onClick={() => setShowForm(true)}>
            Add user
          </button>
        )}
      </div>

      {showForm && (
        <CreateUserForm
          onCreated={handleCreated}
          onCancel={() => setShowForm(false)}
        />
      )}

      <UserFilters
        search={search}
        onSearch={setSearch}
        role={role}
        onRole={setRole}
      />

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {notice && <p className="success">{notice}</p>}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : (
        <UsersTable
          users={users}
          currentUserId={me.id}
          onRoleChange={handleRoleChange}
          onToggleActive={handleToggleActive}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}