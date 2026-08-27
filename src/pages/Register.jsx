import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import events from "../data/events";

function Register() {

  const { id } = useParams();
  const navigate = useNavigate();

  const event = events.find(
    (event) => event.id === Number(id)
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!name || !email || !department) {
      alert("Please fill all fields.");
      return;
    }

    const registration = {
      eventId: event.id,
      eventTitle: event.title,
      name,
      email,
      department
    };

    const existingRegistrations =
      JSON.parse(
        localStorage.getItem("registrations")
      ) || [];

    existingRegistrations.push(registration);

    localStorage.setItem(
      "registrations",
      JSON.stringify(existingRegistrations)
    );

    alert("Registration successful!");

    navigate("/my-events");
  };

  if (!event) {
    return (
      <div className="page-container">
        <h2>Event not found</h2>
      </div>
    );
  }

  return (
    <div className="register-container">

      <div className="register-card">

        <h1>Register for Event</h1>

        <h2>{event.title}</h2>

        <p>📅 {event.date}</p>
        <p>⏰ {event.time}</p>
        <p>📍 {event.venue}</p>

        <form onSubmit={handleSubmit}>

          <label>Student Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Department</label>

          <input
            type="text"
            placeholder="Example: ECE"
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
          />

          <button type="submit">
            Confirm Registration
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;