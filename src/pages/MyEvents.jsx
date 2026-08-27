import { useEffect, useState } from "react";

function MyEvents() {

  const [registrations, setRegistrations] =
    useState([]);

  useEffect(() => {

    const savedRegistrations =
      JSON.parse(
        localStorage.getItem("registrations")
      ) || [];

    setRegistrations(savedRegistrations);

  }, []);

  const cancelRegistration = (index) => {

    const updatedRegistrations =
      registrations.filter(
        (_, i) => i !== index
      );

    setRegistrations(updatedRegistrations);

    localStorage.setItem(
      "registrations",
      JSON.stringify(updatedRegistrations)
    );
  };

  return (
    <div className="page-container">

      <h1>My Events</h1>

      <p className="page-description">
        Events you have registered for.
      </p>

      {registrations.length === 0 ? (

        <div className="empty-events">
          <h2>No registered events</h2>

          <p>
            You haven't registered for any events yet.
          </p>
        </div>

      ) : (

        <div className="my-events-list">

          {registrations.map((registration, index) => (

            <div
              className="my-event-card"
              key={index}
            >

              <h2>
                {registration.eventTitle}
              </h2>

              <p>
                <strong>Name:</strong>{" "}
                {registration.name}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {registration.email}
              </p>

              <p>
                <strong>Department:</strong>{" "}
                {registration.department}
              </p>

              <button
                onClick={() =>
                  cancelRegistration(index)
                }
                className="cancel-button"
              >
                Cancel Registration
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default MyEvents;