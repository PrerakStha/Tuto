import api from "./axios.js";

// register and updateProfile receive a FormData object (text fields + the image file)

export async function registerRequest(formData) {
  const res = await api.post("/auth/register", formData);
  return res.data;
}

export async function loginRequest(data) {
  const res = await api.post("/auth/login", data);
  return res.data;
}

export async function getMeRequest() {
  const res = await api.get("/auth/me");
  return res.data;
}

export async function updateProfileRequest(formData) {
  const res = await api.put("/auth/profile", formData);
  return res.data;
}

export async function removeAvatarRequest() {
  const res = await api.delete("/auth/avatar");
  return res.data;
}

export async function deleteAccountRequest(password) {
  const res = await api.delete("/auth/account", { data: { password } });
  return res.data;
}