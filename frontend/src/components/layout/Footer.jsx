import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 Tuto</span>
      <Link to="/terms">Terms and Conditions</Link>
    </footer>
  );
}