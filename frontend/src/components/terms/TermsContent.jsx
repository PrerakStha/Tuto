const sections = [
  {
    title: "1. Using Tuto",
    text: "Tuto lets students book one-to-one sessions with tutors and meet them through live video calls. By creating an account you agree to these terms.",
  },
  {
    title: "2. Accounts",
    text: "You must provide accurate details when you register as a student or a tutor. You are responsible for keeping your password secure and for all activity on your account.",
  },
  {
    title: "3. Bookings and payments",
    text: "A booking is confirmed only after payment is verified through the Khalti payment gateway. Tutors may accept or decline a booking request. Each time slot can only be booked by one student.",
  },
  {
    title: "4. Cancellations",
    text: "Students can cancel a booking from their dashboard. Refunds depend on how close the cancellation is to the session start time.",
  },
  {
    title: "5. Conduct during sessions",
    text: "Be respectful during video calls and chat. Sessions must not be recorded or shared without the consent of both participants. Accounts that break these rules may be suspended by an admin.",
  },
  {
    title: "6. Privacy",
    text: "We store only the information needed to run the service, such as your name, email and booking history. Passwords are stored in an encrypted (hashed) form and are never visible to us.",
  },
  {
    title: "7. Limitation of liability",
    text: "Tuto connects students and tutors but does not guarantee the quality of any session or the availability of any tutor. Video call quality depends on your internet connection.",
  },
  {
    title: "8. Changes to these terms",
    text: "We may update these terms from time to time. Continued use of Tuto after changes means you accept the updated terms.",
  },
];

export default function TermsContent() {
  return (
    <>
      <h1>Terms and Conditions</h1>
      <p className="muted">Last updated: October 2026</p>

      {sections.map((s) => (
        <section key={s.title}>
          <h2>{s.title}</h2>
          <p>{s.text}</p>
        </section>
      ))}
    </>
  );
}