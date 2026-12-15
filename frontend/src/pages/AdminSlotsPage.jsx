import { useEffect, useState } from "react";
import { getSlots, deleteSlot } from "../api/availabilityService.js";
import SlotTable from "../components/availability/SlotTable.jsx";

export default function AdminSlotsPage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadSlots() {
    try {
      setSlots(await getSlots());
    } catch (err) {
      setError(err.response?.data?.message || "Could not load slots");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSlots();
  }, []);

  async function handleDelete(slot) {
    if (!window.confirm("Delete this slot?")) return;
    setError("");
    try {
      await deleteSlot(slot._id);
      await loadSlots();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete slot");
    }
  }

  return (
    <div className="page">
      <h1>All tutor slots</h1>
      <p className="muted">Admins can view and remove any unbooked slot.</p>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="muted">Loading...</p>
      ) : (
        <SlotTable slots={slots} onDelete={handleDelete} showTutor />
      )}
    </div>
  );
}