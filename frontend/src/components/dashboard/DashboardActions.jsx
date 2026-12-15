import { Link } from "react-router-dom";

const actions = {
  student: {
    to: "/slots",
    title: "Browse available slots",
    text: "See when tutors are free.",
  },
  tutor: {
    to: "/tutor/availability",
    title: "Manage my availability",
    text: "Add, edit or remove the time slots students can book.",
  },
  admin: {
    to: "/admin/slots",
    title: "View all slots",
    text: "Monitor and remove tutor slots.",
  },
};

export default function DashboardActions({ role }) {
  const action = actions[role];
  if (!action) return null;

  return (
    <Link to={action.to} className="action-card">
      <h3>{action.title}</h3>
      <p>{action.text}</p>
    </Link>
  );
}