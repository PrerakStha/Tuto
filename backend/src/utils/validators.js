export function isValidEmail(email) {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isStrongPassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    /[A-Za-z]/.test(password) &&
    /\d/.test(password)
  );
}

export function validateNewUser({ name, email, password }) {
  if (!name || !email || !password) {
    return "Name, email and password are required";
  }
  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    name.trim().length > 50
  ) {
    return "Name must be between 2 and 50 characters";
  }
  if (!isValidEmail(email)) return "Enter a valid email address";
  if (!isStrongPassword(password)) {
    return "Password must be at least 8 characters and include a letter and a number";
  }
  return null;
}


export function isValidDate(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date);
  return !isNaN(parsed) && parsed.toISOString().slice(0, 10) === date;
}

export function isValidTime(time) {
  return typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}


export function todayString() {
  return new Date().toLocaleDateString("en-CA");
}