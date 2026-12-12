import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "./ProtectedRoutes.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();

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
            <button className="nav-btn" onClick={logout}>
              Log out
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-btn">
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}