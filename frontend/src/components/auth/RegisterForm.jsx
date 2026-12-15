import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { homePathFor } from "../../utils/roleHelpers.js";
import { validateRegister } from "../../utils/validators.js";
import FormField from "../common/FormField.jsx";

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState("student");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const found = validateRegister({ ...form, agreed });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      const user = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role,
      });
      navigate(homePathFor(user.role));
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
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

      <FormField
        label="Full name"
        name="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        error={errors.password}
      />
      <FormField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      <label className="terms-check">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        <span>
          I agree to the <Link to="/terms">Terms and Conditions</Link>
        </span>
      </label>
      {errors.agreed && <p className="field-error">{errors.agreed}</p>}

      {serverError && <p className="error">{serverError}</p>}

      <button className="primary" type="submit" disabled={submitting}>
        {submitting ? "Please wait..." : "Create account"}
      </button>
    </form>
  );
}