// what the API is allowed to send about a user (never the password)
export function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar || "",
    isActive: user.isActive,
    createdAt: user.createdAt,
  };
}