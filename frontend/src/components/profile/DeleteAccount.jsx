import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import FormField from "../common/FormField.jsx";

export default function DeleteAccount() {
  const { user, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // admin accounts are managed from the admin side
  if (!user || user.role === "admin") return null;

  function handleCancel() {
    setOpen(false);
    setPassword("");
    setError("");
  }

  async function handleDelete(e) {
    e.preventDefault();
    setError("");

    if (!password) {
      setError("Enter your password to confirm");
      return;
    }

    setSubmitting(true);
    try {
      await deleteAccount(password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      setSubmitting(false);
    }
  }

  return (
    <section className="danger-zone">
      <h2>Delete account</h2>
      <p className="muted">
        This permanently removes your account, your profile picture and
        everything linked to you. It cannot be undone.
      </p>

      {!open ? (
        <button className="btn-danger" onClick={() => setOpen(true)}>
          Delete my account
        </button>
      ) : (
        <form onSubmit={handleDelete} noValidate>
          <FormField
            label="Enter your password to confirm"
            name="deletePassword"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          <div className="form-actions">
            <button className="btn-danger" type="submit" disabled={submitting}>
              {submitting ? "Deleting..." : "Yes, delete my account"}
            </button>
            <button className="btn-outline" type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  );
}