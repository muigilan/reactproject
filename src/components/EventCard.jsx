import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="event-card">

      <span className="event-category">
        {event.category}
      </span>

      <h3>{event.title}</h3>

      <p>{event.description}</p>

      <div className="event-details">
        <p>📅 {event.date}</p>
        <p>⏰ {event.time}</p>
        <p>📍 {event.venue}</p>
      </div>

      <Link
        to={`/register/${event.id}`}
        className="register-button"
      >
        Register
      </Link>

    </div>
  );
}

export default EventCard;