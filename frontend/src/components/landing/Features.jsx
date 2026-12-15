const features = [
  {
    title: "Find the right tutor",
    text: "Filter tutors by subject, price and the time you are free.",
  },
  {
    title: "Instant booking",
    text: "Choose a slot and book it. No double bookings, no back and forth.",
  },
  {
    title: "Live video sessions",
    text: "Meet in a built-in video call with chat. No plugins needed.",
  },
];

export default function Features() {
  return (
    <section className="features">
      {features.map((f) => (
        <div className="feature-card" key={f.title}>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </div>
      ))}
    </section>
  );
}