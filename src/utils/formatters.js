const pesoFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  minimumFractionDigits: 0,
});

const eventDateFormatter = new Intl.DateTimeFormat("en-PH", {
  weekday: "short",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function formatPrice(amountInPhp) {
  return pesoFormatter.format(amountInPhp);
}

// Converts a 24-hour string such as "22:00" into "10:00 PM".
export function formatTime(time24h) {
  const [hourText, minuteText] = time24h.split(":");
  const hour = Number(hourText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minuteText} ${suffix}`;
}

export function formatEventDate(isoDate) {
  return eventDateFormatter.format(new Date(`${isoDate}T00:00:00`));
}

export function isUpcomingDate(isoDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(`${isoDate}T00:00:00`) >= today;
}