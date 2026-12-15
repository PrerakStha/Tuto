import { Link } from "react-router-dom";
import TermsContent from "../components/terms/TermsContent.jsx";

export default function TermsPage() {
  return (
    <div className="terms">
      <TermsContent />
      <Link to="/" className="back-link">
        ← Back to home
      </Link>
    </div>
  );
}