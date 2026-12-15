import { todayString } from "./dateHelpers.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
}) {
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

  if (!confirmPassword) errors.confirmPassword = "Please confirm your password";
  else if (confirmPassword !== password)
    errors.confirmPassword = "Passwords do not match";

  if (!agreed) errors.agreed = "You must accept the Terms and Conditions";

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