import Navbar from "../components/NavBar.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard({ title }) {
  const { user } = useAuth();

  const createdAt = new Date(user.createdAt);
  const createdDate = createdAt.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const createdTime = createdAt.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <>
      <Navbar />

      <main className="dashboard">
        <h1>{title}</h1>
        <p className="muted">Welcome back, {user.name}</p>

        <div className="profile-card">
          <div className="profile-row">
            <span className="label">Name</span>
            <span>{user.name}</span>
          </div>
          <div className="profile-row">
            <span className="label">Email</span>
            <span>{user.email}</span>
          </div>
          <div className="profile-row">
            <span className="label">Role</span>
            <span className="badge">{user.role}</span>
          </div>
          <div className="profile-row">
            <span className="label">Account created</span>
            <span>
              {createdDate} at {createdTime}
            </span>
          </div>
        </div>
      </main>
    </>
  );
}