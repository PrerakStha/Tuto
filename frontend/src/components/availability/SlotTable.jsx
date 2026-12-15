import { formatSlotDate } from "../../utils/dateHelpers.js";

export default function SlotTable({ slots, onEdit, onDelete, showTutor }) {
  if (slots.length === 0) {
    return <p className="muted">No slots to show.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {showTutor && <th>Tutor</th>}
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot._id}>
              {showTutor && <td>{slot.tutor?.name || "Unknown"}</td>}
              <td>{formatSlotDate(slot.date)}</td>
              <td>
                {slot.startTime} - {slot.endTime}
              </td>
              <td>
                <span className={slot.isBooked ? "pill booked" : "pill free"}>
                  {slot.isBooked ? "Booked" : "Available"}
                </span>
              </td>
              <td className="row-actions">
                {onEdit && (
                  <button
                    className="btn-small"
                    disabled={slot.isBooked}
                    onClick={() => onEdit(slot)}
                  >
                    Edit
                  </button>
                )}
                {onDelete && (
                  <button
                    className="btn-small danger"
                    disabled={slot.isBooked}
                    onClick={() => onDelete(slot)}
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}