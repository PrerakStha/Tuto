import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { homePathFor } from "../../utils/roleHelpers.js";
import Avatar from "../common/Avatar.jsx";

const roleLinks = {
  student: [{ to: "/slots", label: "Browse slots" }],
  tutor: [{ to: "/tutor/availability", label: "My availability" }],
  admin: [
    { to: "/admin/slots", label: "All slots" },
    { to: "/admin/users", label: "Users" },
  ],
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const extraLinks = user ? roleLinks[user.role] || [] : [];

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Tuto<span className="dot">.</span>
      </Link>

      <div className="nav-links">
        <Link to="/terms">Terms</Link>
        {user ? (
          <>
            <Link to={homePathFor(user.role)}>Dashboard</Link>
            {extraLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
            <Link to="/profile" className="nav-profile">
              <Avatar src={user.avatar} name={user.name} size={32} />
              <span>{user.name.split(" ")[0]}</span>
            </Link>
            <button className="nav-btn" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Sign in</Link>
            <Link to="/register" className="nav-btn nav-btn-solid">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}