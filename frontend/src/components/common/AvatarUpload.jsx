import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar.jsx";

// file picker with a live preview
// file: the File chosen now (or null), currentUrl: the saved picture, if any
export default function AvatarUpload({ file, onChange, error, currentUrl, name }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState("");

  // build a preview URL for the chosen file and clean it up afterwards
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handlePick(e) {
    onChange(e.target.files[0] || null);
    e.target.value = ""; // lets the same file be picked again
  }

  const hasPicture = Boolean(preview || currentUrl);

  return (
    <div className="avatar-upload">
      <Avatar src={preview || currentUrl} name={name} size={88} />

      <div>
        <button
          type="button"
          className="btn-outline"
          onClick={() => inputRef.current.click()}
        >
          {hasPicture ? "Change photo" : "Choose photo"}
        </button>
        <p className="hint">JPG, PNG or WebP, up to 2 MB</p>
        {error && <p className="field-error">{error}</p>}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handlePick}
        hidden
      />
    </div>
  );
}