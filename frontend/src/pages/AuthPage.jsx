import { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../components/ProtectedRoutes.jsx";

export default function AuthPage() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate;

  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);

  if (user) return <Navigate to={homePathFor(user.role)} replace />;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      let loggedIn;
      if (mode === "login") {
        loggedIn = await login({ email: form.email, password: form.password });
      } else {
        loggedIn = await register({ ...form, role });
      }
      navigate(homePathFor(loggedIn.role));
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    }
  }

  return (
    <div className="auth-layout">
      <div className="auth-left">
        <h2>Tuto</h2>
        <h1>
          Book a tutor.
          <br />
          Meet face to face online.
        </h1>
        <p>
          Find a tutor for your subject, pick a time and join the session from
          your browser.
        </p>
      </div>

      <div className="auth-right">
        <div className="tabs">
          <button
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => setMode("login")}
            type="button"
          >
            Log in
          </button>
          <button
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => setMode("register")}
            type="button"
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <div className="role-toggle">
                <button
                  type="button"
                  className={role === "student" ? "role active" : "role"}
                  onClick={() => setRole("student")}
                >
                  I am a student
                </button>
                <button
                  type="button"
                  className={role === "tutor" ? "role active" : "role"}
                  onClick={() => setRole("tutor")}
                >
                  I am a tutor
                </button>
              </div>

              <label>Full name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </>
          )}

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            minLength={mode === "register" ? 8 : undefined}
            required
          />
          {mode === "register" && (
            <label className="terms-check">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                required
              />
              <span>
                I agree to the <Link to="/terms">Terms and Conditions</Link>
              </span>
            </label>
          )}

          {error && <p className="error">{error}</p>}

          <button className="primary" type="submit" disabled={submitting}>
            {submitting
              ? "Please wait..."
              : mode === "login"
                ? "Log in"
                : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}
