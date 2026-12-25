const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// the backend address without the /api part, e.g. http://localhost:5000
const FILE_BASE = API_URL.replace(/\/api\/?$/, "");

// "/uploads/avatars/x.jpg" -> "http://localhost:5000/uploads/avatars/x.jpg"
export function fileUrl(path) {
  if (!path) return "";
  if (/^(https?:|blob:|data:)/.test(path)) return path;
  return `${FILE_BASE}${path}`;
}