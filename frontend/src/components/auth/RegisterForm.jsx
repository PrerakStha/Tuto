import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { homePathFor } from "../../utils/roleHelpers.js";
import { validateRegister, validateAvatarFile } from "../../utils/validators.js";
import FormField from "../common/FormField.jsx";
import AvatarUpload from "../common/AvatarUpload.jsx";

export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useStates("student");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [avatar, setAvatar] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  function handleAvatar(file) {
    setAvatar(file);
    setErrors({ ...errors, avatar: validateAvatarFile(file) || undefined });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const found = validateRegister({ ...form, agreed, avatar });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // the picture is a file, so the request is multipart form data
    const data = new FormData();
    data.append("name", form.name.trim());
    data.append("email", form.email.trim());
    data.append("password", form.password);
    data.append("role", role);
    data.append("avatar", avatar);

    setSubmitting(true);
    try {
      const user = await register(data);
      navigate(homePathFor(user.role));
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AvatarUpload
        file={avatar}
        onChange={handleAvatar}
        error={errors.avatar}
        name={form.name}
      />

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
        autoComplete="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
      />
      <FormField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        value={form.password}
        onChange={handleChange}
        error={errors.password}
      />
      <FormField
        label="Confirm password"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      <label className="terms-check">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => {
            setAgreed(e.target.checked);
            if (errors.agreed) setErrors({ ...errors, agreed: undefined });
          }}
        />
        <span>
          I agree to the <Link to="/terms">Terms and Conditions</Link>
        </span>
      </label>
      {errors.agreed && <p className="field-error">{errors.agreed}</p>}

      {serverError && (
        <p className="error" role="alert">
          {serverError}
        </p>
      )}

      <button className="primary" type="submit" disabled={submitting}>
        {submitting ? "Please wait..." : "Create account"}
      </button>
    </form>
  );
}