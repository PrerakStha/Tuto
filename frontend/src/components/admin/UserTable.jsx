import Avatar from "../common/Avatar.jsx";

function formatJoined(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function UsersTable({
  users,
  currentUserId,
  onRoleChange,
  onToggleActive,
  onDelete,
}) {
  if (users.length === 0) {
    return <p className="muted">No users found.</p>;
  }

  return (
    <table className="data-table users-table">
      <thead>
        <tr>
          <th>User</th>
          <th>Role</th>
          <th>Status</th>
          <th>Joined</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => {
          // an admin can't change or remove their own account from here
          const isSelf = user.id === currentUserId;

          return (
            <tr key={user.id}>
              <td data-label="User">
                <div className="user-cell">
                  <Avatar src={user.avatar} name={user.name} size={40} />
                  <div>
                    <strong>
                      {user.name}
                      {isSelf && <span className="you-tag">You</span>}
                    </strong>
                    <span className="user-email">{user.email}</span>
                  </div>
                </div>
              </td>

              <td data-label="Role">
                <select
                  className="role-select"
                  aria-label={`Role for ${user.name}`}
                  value={user.role}
                  disabled={isSelf}
                  onChange={(e) => onRoleChange(user, e.target.value)}
                >
                  <option value="student">Student</option>
                  <option value="tutor">Tutor</option>
                  <option value="admin">Admin</option>
                </select>
              </td>

              <td data-label="Status">
                <span className={user.isActive ? "pill free" : "pill off"}>
                  {user.isActive ? "Active" : "Suspended"}
                </span>
              </td>

              <td data-label="Joined">{formatJoined(user.createdAt)}</td>

              <td className="row-actions">
                <button
                  className="btn-small"
                  disabled={isSelf}
                  onClick={() => onToggleActive(user)}
                >
                  {user.isActive ? "Suspend" : "Activate"}
                </button>
                <button
                  className="btn-small danger"
                  disabled={isSelf}
                  onClick={() => onDelete(user)}
                >
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}