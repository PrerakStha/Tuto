import { useAuth } from "../context/AuthContext.jsx";
import ProfileCard from "../components/dashboard/ProfileCard.jsx";
import DashboardActions from "../components/dashboard/DashboardActions.jsx";

export default function DashboardPage({ title }) {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <h1>{title}</h1>
      <p className="muted">Welcome back, {user.name}</p>

      <ProfileCard user={user} />
      <DashboardActions role={user.role} />
    </div>
  );
}