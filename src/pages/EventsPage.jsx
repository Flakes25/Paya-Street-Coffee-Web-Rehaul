import { useMemo, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import FilterTabs from "../components/ui/FilterTabs";
import EmptyState from "../components/ui/EmptyState";
import SectionHeading from "../components/ui/SectionHeading";
import CtaBanner from "../components/sections/CtaBanner";
import EventCard from "../components/cards/EventCard";
import usePageTitle from "../hooks/usePageTitle";
import { eventTypes, events } from "../data/events";
import { isUpcomingDate } from "../utils/formatters";

const timeOptions = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past events" },
];

const popupPerks = [
  {
    id: "mobile-bar",
    title: "We bring the bar",
    description: "Espresso machine, baristas and cups, all set up at your venue.",
  },
  {
    id: "custom-menu",
    title: "Menu to fit your crowd",
    description: "Pick a short list of signatures or add a seasonal drink for your guests.",
  },
  {
    id: "any-occasion",
    title: "Any occasion",
    description: "Weddings, birthdays, company events, school fairs and community markets.",
  },
];

export default function EventsPage() {
  usePageTitle("Events");

  const [activeTimeId, setActiveTimeId] = useState("upcoming");
  const [activeTypeId, setActiveTypeId] = useState("all");

  const visibleEvents = useMemo(() => {
    const isShowingUpcoming = activeTimeId === "upcoming";

    return events
      .filter((event) => {
        const matchesTime = isUpcomingDate(event.eventDate) === isShowingUpcoming;
        const matchesType = activeTypeId === "all" || event.typeId === activeTypeId;
        return matchesTime && matchesType;
      })
      .sort((first, second) =>
        isShowingUpcoming
          ? first.eventDate.localeCompare(second.eventDate)
          : second.eventDate.localeCompare(first.eventDate)
      );
  }, [activeTimeId, activeTypeId]);

  const resetFilters = () => {
    setActiveTimeId("upcoming");
    setActiveTypeId("all");
  };

  return (
    <>
      <PageHeader
        eyebrow="Events & Pop-ups"
        title="Catch Paya Out and About"
        subtitle="Markets, workshops and community nights. Or book our coffee bar for your own event."
      />

      <section className="container py-5">
        <FilterTabs
          ariaLabel="Show upcoming or past events"
          options={timeOptions}
          activeId={activeTimeId}
          onChange={setActiveTimeId}
        />
        <FilterTabs
          ariaLabel="Filter events by type"
          options={eventTypes}
          activeId={activeTypeId}
          onChange={setActiveTypeId}
        />

        <p className="text-center text-body-secondary small" aria-live="polite">
          Showing {visibleEvents.length} {visibleEvents.length === 1 ? "event" : "events"}
        </p>

        {visibleEvents.length > 0 ? (
          <div className="row g-3 g-md-4">
            {visibleEvents.map((event) => (
              <div className="col-12 col-md-6 col-lg-4" key={event.id}>
                <EventCard event={event} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No events found"
            message="Try another event type, or check the past events."
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        )}

        <p className="text-center text-body-secondary small mt-5 mb-0">
          Event details shown are sample data for this website concept.
        </p>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="Book Paya"
            title="Bring Paya to your event"
            subtitle="Our pop-up coffee bar can travel across Pampanga."
          />
          <div className="row g-3 g-md-4">
            {popupPerks.map((perk) => (
              <div className="col-12 col-md-4" key={perk.id}>
                <article className="card h-100 border-0 shadow-sm p-4">
                  <h3 className="h5">{perk.title}</h3>
                  <p className="text-body-secondary mb-0">{perk.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Planning something?"
        text="Tell us the date, venue and guest count and we will get back to you."
        primaryLabel="Book a pop-up"
        primaryTo="/contact?topic=popup"
        secondaryLabel="See the menu"
        secondaryTo="/menu"
      />
    </>
  );
}