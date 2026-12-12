import { Link } from "react-router-dom";
import Navbar from "../components/NavBar.jsx";

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="terms">
        <h1>Terms and Conditions</h1>
        <p className="muted">Last updated: October 2026</p>

        <h2>1. Using Tuto</h2>
        <p>
          Tuto lets students book one-to-one sessions with tutors and meet
          them through live video calls. By creating an account you agree to
          these terms.
        </p>

        <h2>2. Accounts</h2>
        <p>
          You must provide accurate details when you register as a student or
          a tutor. You are responsible for keeping your password secure and
          for all activity on your account.
        </p>

        <h2>3. Bookings and payments</h2>
        <p>
          A booking is confirmed only after payment is verified through the
          Khalti payment gateway. Tutors may accept or decline a booking
          request. Each time slot can only be booked by one student.
        </p>

        <h2>4. Cancellations</h2>
        <p>
          Students can cancel a booking from their dashboard. Refunds depend
          on how close the cancellation is to the session start time.
        </p>

        <h2>5. Conduct during sessions</h2>
        <p>
          Be respectful during video calls and chat. Sessions must not be
          recorded or shared without the consent of both participants.
          Accounts that break these rules may be suspended by an admin.
        </p>

        <h2>6. Privacy</h2>
        <p>
          We store only the information needed to run the service, such as
          your name, email and booking history. Passwords are stored in an
          encrypted (hashed) form and are never visible to us.
        </p>

        <h2>7. Limitation of liability</h2>
        <p>
          Tuto connects students and tutors but does not guarantee the
          quality of any session or the availability of any tutor. Video call
          quality depends on your internet connection.
        </p>

        <h2>8. Changes to these terms</h2>
        <p>
          We may update these terms from time to time. Continued use of Tuto
          after changes means you accept the updated terms.
        </p>

        <Link to="/" className="back-link">
          ← Back to home
        </Link>
      </main>
    </>
  );
}