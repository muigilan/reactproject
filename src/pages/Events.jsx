import { useState } from "react";
import events from "../data/events";
import EventCard from "../components/EventCard";

function Events() {

  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Technology",
    "Cultural",
    "Sports",
    "Competition",
    "Workshop"
  ];

  const filteredEvents =
    category === "All"
      ? events
      : events.filter(
          (event) => event.category === category
        );

  return (
    <div className="page-container">

      <h1>Campus Events</h1>

      <p className="page-description">
        Explore all upcoming events on campus.
      </p>

      <div className="filter-buttons">

        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={
              category === item
                ? "filter-button active"
                : "filter-button"
            }
          >
            {item}
          </button>
        ))}

      </div>

      <div className="events-grid">

        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}

      </div>

    </div>
  );
}

export default Events;