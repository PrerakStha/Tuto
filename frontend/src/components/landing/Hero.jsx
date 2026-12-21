import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { homePathFor } from "../../utils/roleHelpers.js";

export default function Hero() {
  const { user } = useAuth();

  return (
    <section className="hero">
      <h1>
        Book a tutor.
        <br />
        Learn face to face, online.
      </h1>
      <p>
        Find a tutor for your subject, pick a time that works for you and join
        the live session right from your browser. No extra links, no missed
        sessions.
      </p>
      <div className="hero-actions">
        {user ? (
          <Link to={homePathFor(user.role)} className="btn-primary">
            Go to dashboard
          </Link>
        ) : (
          <>
            <Link to="/register" className="btn-primary">
              Get started
            </Link>
            <Link to="/login" className="btn-outline-link">
              Sign in
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
