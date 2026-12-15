import api from "./axios.js";

export async function getSlots(params = {}) {
  const res = await api.get("/availability", { params });
  return res.data;
}

export async function createSlot(data) {
  const res = await api.post("/availability", data);
  return res.data;
}

export async function updateSlot(id, data) {
  const res = await api.put(`/availability/${id}`, data);
  return res.data;
}

export async function deleteSlot(id) {
  const res = await api.delete(`/availability/${id}`);
  return res.data;
}