import PlaceholderArt from "../ui/PlaceholderArt";
import { eventTypes } from "../../data/events";
import { formatEventDate, isUpcomingDate } from "../../utils/formatters";

export default function EventCard({ event }) {
  const typeLabel = eventTypes.find((type) => type.id === event.typeId)?.label ?? "Event";
  const isUpcoming = isUpcomingDate(event.eventDate);

  return (
    <article className="card h-100 border-0 shadow-sm card-lift overflow-hidden">
      <PlaceholderArt kind="event" tone={event.tone} label={`${event.title} illustration`} />
      <div className="card-body d-flex flex-column">
        <div className="d-flex flex-wrap gap-1 mb-2">
          <span className="badge text-bg-primary">{typeLabel}</span>
          <span className={`badge ${isUpcoming ? "text-bg-success" : "text-bg-secondary"}`}>
            {isUpcoming ? "Upcoming" : "Past event"}
          </span>
        </div>
        <h3 className="h5 card-title">{event.title}</h3>
        <p className="text-body-secondary small flex-grow-1">{event.summary}</p>
        <p className="small fw-semibold mb-0">{formatEventDate(event.eventDate)}</p>
        <p className="small text-body-secondary mb-0">
          {event.venue}, {event.city}
        </p>
      </div>
    </article>
  );
}