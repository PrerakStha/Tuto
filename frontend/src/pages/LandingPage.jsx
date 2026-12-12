import { Link } from "react-router-dom";
import Navbar from "../components/NavBar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../components/ProtectedRoutes.jsx";

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>
          Book a tutor.
          <br />
          Learn face to face, online.
        </h1>
        <p>
          Find a tutor for your subject, pick a time that works for you and
          join the live session right from your browser. No extra links, no
          missed sessions.
        </p>
        <div className="hero-actions">
          {user ? (
            <Link to={homePathFor(user.role)} className="btn-primary">
              Go to dashboard
            </Link>
          ) : (
            <Link to="/login" className="btn-primary">
              Get started
            </Link>
          )}
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Find the right tutor</h3>
          <p>Filter tutors by subject, price and the time you are free.</p>
        </div>
        <div className="feature-card">
          <h3>Instant booking</h3>
          <p>Choose a slot and book it. No double bookings, no back and forth.</p>
        </div>
        <div className="feature-card">
          <h3>Live video sessions</h3>
          <p>Meet in a built-in video call with chat. No plugins needed.</p>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 Tuto</span>
        <Link to="/terms">Terms and Conditions</Link>
      </footer>
    </>
  );
}