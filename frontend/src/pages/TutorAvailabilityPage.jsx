import { useEffect, useState } from "react";
import {
  getSlots,
  createSlot,
  updateSlot,
  deleteSlot,
} from "../api/availabilityService.js";
import SlotForm from "../components/availability/SlotForm.jsx";
import SlotTable from "../components/availability/SlotTable.jsx";

export default function TutorAvailabilityPage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // slot being edited
  const [submitting, setSubmitting] = useState(false);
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

  // create or update, depending on whether a slot is being edited
  async function handleSave(values) {
    setError("");
    setSubmitting(true);
    try {
      if (editing) {
        await updateSlot(editing._id, values);
        setEditing(null);
      } else {
        await createSlot(values);
      }
      await loadSlots();
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(slot) {
    if (!window.confirm("Delete this slot?")) return;
    setError("");
    try {
      await deleteSlot(slot._id);
      if (editing?._id === slot._id) setEditing(null);
      await loadSlots();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete slot");
    }
  }

  return (
    <div className="page">
      <h1>My availability</h1>
      <p className="muted">Set the times students can book you.</p>

      <SlotForm
        key={editing?._id || "new"}
        initialValues={
          editing && {
            date: editing.date,
            startTime: editing.startTime,
            endTime: editing.endTime,
          }
        }
        onSubmit={handleSave}
        onCancel={() => {
          setEditing(null);
          setError("");
        }}
        submitting={submitting}
        serverError={error}
      />

      <h2>Your slots</h2>
      {loading ? (
        <p className="muted">Loading...</p>
      ) : (
        <SlotTable slots={slots} onEdit={setEditing} onDelete={handleDelete} />
      )}
    </div>
  );
}