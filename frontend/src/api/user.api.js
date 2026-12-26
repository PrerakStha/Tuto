import api from "./axios.js";

export async function getUsers(params = {}) {
  const res = await api.get("/users", { params });
  return res.data;
}

// formData holds name, email, password, role and (optionally) the avatar file
export async function createUser(formData) {
  const res = await api.post("/users", formData);
  return res.data;
}

export async function updateUser(id, data) {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
}

export async function deleteUser(id) {
  const res = await api.delete(`/users/${id}`);
  return res.data;
}