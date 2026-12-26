import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { validateProfile, validateAvatarFile } from "../../utils/validators.js";
import FormField from "../common/FormField.jsx";
import AvatarUpload from "../common/AvatarUpload.jsx";

export default function ProfileForm() {
  const { user, updateProfile, removeAvatar } = useAuth();

  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleAvatar(file) {
    setAvatar(file);
    setErrors({
      ...errors,
      avatar: validateAvatarFile(file, { required: false }) || undefined,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setSuccess("");

    const found = validateProfile({ name, avatar });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const data = new FormData();
    data.append("name", name.trim());
    if (avatar) data.append("avatar", avatar);

    setSubmitting(true);
    try {
      await updateProfile(data);
      setAvatar(null);
      setSuccess("Profile updated");
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  // only admins may have no picture
  async function handleRemove() {
    setServerError("");
    setSuccess("");
    try {
      await removeAvatar();
      setSuccess("Photo removed");
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong");
    }
  }

  return (
    <form className="profile-section" onSubmit={handleSubmit} noValidate>
      <AvatarUpload
        file={avatar}
        onChange={handleAvatar}
        error={errors.avatar}
        currentUrl={user.avatar}
        name={user.name}
      />
      {user.role === "admin" && user.avatar && !avatar && (
        <button type="button" className="link-btn" onClick={handleRemove}>
          Remove photo
        </button>
      )}

      <FormField
        label="Full name"
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
      />
      <FormField label="Email" name="email" value={user.email} disabled readOnly />
      <FormField label="Role" name="role" value={user.role} disabled readOnly />

      {serverError && (
        <p className="error" role="alert">
          {serverError}
        </p>
      )}
      {success && <p className="success">{success}</p>}

      <button className="btn-solid form-submit" type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}