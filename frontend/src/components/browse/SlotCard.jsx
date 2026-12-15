import { formatSlotDate } from "../../utils/dateHelpers.js";

export default function SlotCard({ slot }) {
  return (
    <div className="slot-card">
      <h3>{slot.tutor?.name || "Tutor"}</h3>
      <p>{formatSlotDate(slot.date)}</p>
      <p className="slot-time">
        {slot.startTime} - {slot.endTime}
      </p>
    </div>
  );
}