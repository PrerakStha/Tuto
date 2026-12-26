export default function UserFilters({ search, onSearch, role, onRole }) {
  return (
    <div className="user-filters">
      <input
        type="search"
        placeholder="Search by name or email"
        aria-label="Search users"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        aria-label="Filter by role"
        value={role}
        onChange={(e) => onRole(e.target.value)}
      >
        <option value="">All roles</option>
        <option value="student">Students</option>
        <option value="tutor">Tutors</option>
        <option value="admin">Admins</option>
      </select>
    </div>
  );
}