import { fileUrl } from "../../utils/imageUrl.js";

// round profile picture, falls back to the user's initials
export default function Avatar({ src, name = "", size = 40 }) {
  const url = fileUrl(src);
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

  if (url) {
    return (
      <img
        className="avatar"
        src={url}
        alt={name}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <span
      className="avatar avatar-fallback"
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      aria-label={name}
    >
      {initials || "?"}
    </span>
  );
}