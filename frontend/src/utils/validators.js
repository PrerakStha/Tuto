import { todayString } from "./dateHelpers.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024; // 2 MB

// returns an error message, or "" when the file is fine
export function validateAvatarFile(file, { required = true } = {}) {
  if (!file) return required ? "Profile picture is required" : "";
  if (!AVATAR_TYPES.includes(file.type)) {
    return "Only JPG, PNG or WebP images are allowed";
  }
  if (file.size > AVATAR_MAX_BYTES) return "Image must be under 2 MB";
  return "";
}

export function validateLogin({ email, password }) {
  const errors = {};

  if (!email.trim()) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email address";

  if (!password) errors.password = "Password is required";

  return errors;
}

export function validateRegister({
  name,
  email,
  password,
  confirmPassword,
  agreed,
  avatar,
}) {
  const errors = {};

  const avatarError = validateAvatarFile(avatar);
  if (avatarError) errors.avatar = avatarError;

  if (!name.trim()) errors.name = "Full name is required";
  else if (name.trim().length < 2 || name.trim().length > 50)
    errors.name = "Name must be between 2 and 50 characters";

  if (!email.trim()) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email address";

  if (!password) errors.password = "Password is required";
  else if (password.length < 8)
    errors.password = "Password must be at least 8 characters";
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    errors.password = "Password must include a letter and a number";

  if (!confirmPassword) errors.confirmPassword = "Please confirm your password";
  else if (confirmPassword !== password)
    errors.confirmPassword = "Passwords do not match";

  if (!agreed) errors.agreed = "You must accept the Terms and Conditions";

  return errors;
}

// the picture is optional here: users already have one
export function validateProfile({ name, avatar }) {
  const errors = {};

  if (!name.trim()) errors.name = "Full name is required";
  else if (name.trim().length < 2 || name.trim().length > 50)
    errors.name = "Name must be between 2 and 50 characters";

  const avatarError = validateAvatarFile(avatar, { required: false });
  if (avatarError) errors.avatar = avatarError;

  return errors;
}

export function validateSlot({ date, startTime, endTime }) {
  const errors = {};

  if (!date) errors.date = "Date is required";
  else if (date < todayString()) errors.date = "Date cannot be in the past";

  if (!startTime) errors.startTime = "Start time is required";
  if (!endTime) errors.endTime = "End time is required";
  else if (startTime && endTime <= startTime)
    errors.endTime = "End time must be after start time";

  return errors;
}

// admin "create user": the picture is only optional for admins
export function validateCreateUser({ name, email, password, role, avatar }) {
  const errors = {};

  if (!name.trim()) errors.name = "Full name is required";
  else if (name.trim().length < 2 || name.trim().length > 50)
    errors.name = "Name must be between 2 and 50 characters";

  if (!email.trim()) errors.email = "Email is required";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email address";

  if (!password) errors.password = "Password is required";
  else if (password.length < 8)
    errors.password = "Password must be at least 8 characters";
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    errors.password = "Password must include a letter and a number";

  if (!["student", "tutor", "admin"].includes(role))
    errors.role = "Choose a role";

  const avatarError = validateAvatarFile(avatar, { required: role !== "admin" });
  if (avatarError) errors.avatar = avatarError;

  return errors;
}