import { useEffect, useState } from "react";
import { getSlots } from "../api/availabilityService.js";
import SlotCard from "../components/browse/SlotCard.jsx";
import { todayString } from "../utils/dateHelpers.js";

export default function BrowseSlotsPage() {
  const [slots, setSlots] = useState([]);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getSlots(date ? { date } : {})
      .then(setSlots)
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load slots"),
      )
      .finally(() => setLoading(false));
  }, [date]);

  return (
    <div className="page">
      <h1>Available slots</h1>
      <p className="muted">Upcoming times when tutors are free.</p>

      <div className="filter-row">
        <label htmlFor="date-filter">Filter by date</label>
        <input
          id="date-filter"
          type="date"
          min={todayString()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {date && (
          <button className="btn-small" onClick={() => setDate("")}>
            Clear
          </button>
        )}
      </div>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : slots.length === 0 ? (
        <p className="muted">No available slots found.</p>
      ) : (
        <div className="slot-grid">
          {slots.map((slot) => (
            <SlotCard key={slot._id} slot={slot} />
          ))}
        </div>
      )}
    </div>
  );
}