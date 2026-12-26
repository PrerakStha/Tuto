import { useState } from "react";
import { createUser } from "../../api/user.api.js";
import { validateCreateUser, validateAvatarFile } from "../../utils/validators.js";
import FormField from "../common/FormField.jsx";
import AvatarUpload from "../common/AvatarUpload.jsx";

const emptyForm = { name: "", email: "", password: "", role: "student" };

export default function CreateUserForm({ onCreated, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [avatar, setAvatar] = useState(null);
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
    setErrors({
      ...errors,
      avatar:
        validateAvatarFile(file, { required: form.role !== "admin" }) || undefined,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const found = validateCreateUser({ ...form, avatar });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const data = new FormData();
    data.append("name", form.name.trim());
    data.append("email", form.email.trim());
    data.append("password", form.password);
    data.append("role", form.role);
    if (avatar) data.append("avatar", avatar);

    setSubmitting(true);
    try {
      await createUser(data);
      setForm(emptyForm);
      setAvatar(null);
      onCreated();
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="create-user" onSubmit={handleSubmit} noValidate>
      <h2>Add a user</h2>

      <AvatarUpload
        file={avatar}
        onChange={handleAvatar}
        error={errors.avatar}
        name={form.name}
      />
      <p className="hint">
        {form.role === "admin"
          ? "A picture is optional for admins."
          : "A picture is required for students and tutors."}
      </p>

      <div className="create-user-grid">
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
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <div className="form-field">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            className="select"
            value={form.role}
            onChange={handleChange}
          >
            <option value="student">Student</option>
            <option value="tutor">Tutor</option>
            <option value="admin">Admin</option>
          </select>
          {errors.role && <p className="field-error">{errors.role}</p>}
        </div>
      </div>

      {serverError && (
        <p className="error" role="alert">
          {serverError}
        </p>
      )}

      <div className="form-actions">
        <button className="btn-solid" type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create user"}
        </button>
        <button className="btn-outline" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}