import { Link } from "react-router-dom";
import events from "../data/events";
import EventCard from "../components/EventCard";

function Home() {
  return (
    <div>

      <section className="hero">

        <div className="hero-content">

          <h1>Campus Event Hub</h1>

          <p>
            Discover, explore and register for exciting
            events happening on your campus.
          </p>

          <Link to="/events" className="hero-button">
            Explore Events
          </Link>

        </div>

      </section>

      <section className="home-section">

        <h2>Upcoming Events</h2>

        <p className="section-description">
          Don't miss the exciting events happening on campus.
        </p>

        <div className="events-grid">

          {events.slice(0, 3).map((event) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;