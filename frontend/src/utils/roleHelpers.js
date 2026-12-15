export function homePathFor(role) {
  if (role === "tutor") return "/tutor/dashboard";
  if (role === "admin") return "/admin/dashboard";
  return "/dashboard";
}