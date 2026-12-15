import { useState } from "react";
import { validateSlot } from "../../utils/validators.js";
import { todayString } from "../../utils/dateHelpers.js";
import FormField from "../common/FormField.jsx";

const emptyForm = { date: "", startTime: "", endTime: "" };

export default function SlotForm({
  initialValues,
  onSubmit,
  onCancel,
  submitting,
  serverError,
}) {
  const isEditing = Boolean(initialValues);
  const [form, setForm] = useState(initialValues || emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const found = validateSlot(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const ok = await onSubmit(form);
    if (ok && !isEditing) setForm(emptyForm);
  }

  return (
    <form className="slot-form" onSubmit={handleSubmit} noValidate>
      <h3>{isEditing ? "Edit slot" : "Add a new slot"}</h3>

      <div className="slot-form-grid">
        <FormField
          label="Date"
          name="date"
          type="date"
          min={todayString()}
          value={form.date}
          onChange={handleChange}
          error={errors.date}
        />
        <FormField
          label="Start time"
          name="startTime"
          type="time"
          value={form.startTime}
          onChange={handleChange}
          error={errors.startTime}
        />
        <FormField
          label="End time"
          name="endTime"
          type="time"
          value={form.endTime}
          onChange={handleChange}
          error={errors.endTime}
        />
      </div>

      {serverError && <p className="error">{serverError}</p>}

      <div className="form-actions">
        <button className="btn-solid" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : isEditing ? "Save changes" : "Add slot"}
        </button>
        {isEditing && (
          <button className="btn-outline" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}