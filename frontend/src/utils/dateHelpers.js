
export function todayString() {
  return new Date().toLocaleDateString("en-CA");
}

export function formatSlotDate(dateString) {
  return new Date(`${dateString}T00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}