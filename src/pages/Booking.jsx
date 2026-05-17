import { useState, useEffect } from "react";
import api from "../api/api";

function Booking() {
  const [services, setServices] = useState([]);
  const [schedules, setSchedules] = useState([]);

  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    service_id: "",
    booking_date: "",
    booking_time: "",
    notes: ""
  });

  useEffect(() => {
    api.get("/services")
      .then((res) => setServices(res.data || []))
      .catch((err) => console.log(err));

    api.get("/schedules")
      .then((res) => setSchedules(res.data || []))
      .catch((err) => console.log(err));

  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/bookings", form);
      alert("Booking submitted successfully");

      setForm({
        customer_name: "",
        phone: "",
        email: "",
        service_id: "",
        booking_date: "",
        booking_time: "",
        notes: ""
      });

    } catch (err) {
      console.log(err);
      alert("Booking failed");
    }
  };

  const selectedService = services.find(
    (s) => s.id === Number(form.service_id)
  );
  const availableSlots = schedules.filter((s) => {
    const scheduleDate = new Date(s.date).toISOString().split("T")[0];

    return (
      scheduleDate === form.booking_date &&
      Number(s.is_available) === 1
    );
  });

  return (
    <div className="booking-page">

      <form className="booking-form" onSubmit={submit}>
        <h2>Book Appointment</h2>

        <input name="customer_name" placeholder="Full Name" onChange={handleChange} value={form.customer_name} />
        <input name="phone" placeholder="Phone" onChange={handleChange} value={form.phone} />
        <input name="email" placeholder="Email" onChange={handleChange} value={form.email} />

        <select name="service_id" onChange={handleChange} value={form.service_id}>
          <option value="">Select Service</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <input
          type="date"
          name="booking_date"
          onChange={handleChange}
          value={form.booking_date}
        />

        <select
          name="booking_time"
          onChange={handleChange}
          value={form.booking_time}
        >
          <option value="">Select Time Slot</option>

          {availableSlots.length > 0 ? (
            availableSlots.map((slot) => (
              <option key={slot.id} value={slot.start_time}>
                {slot.start_time} - {slot.end_time}
              </option>
            ))
          ) : (
            <option disabled>No available slots</option>
          )}
        </select>

        <textarea name="notes" placeholder="Notes..." onChange={handleChange} value={form.notes} />

        <button className="btn" type="submit">
          Confirm Booking
        </button>
      </form>

      <div className="preview-card">
        <h3>Service Preview</h3>

        {selectedService ? (
          <>
            <img src={selectedService.image} alt="" />
            <p><b>{selectedService.name}</b></p>
            <p>{selectedService.category}</p>
            <p>${selectedService.price}</p>
            <p>{selectedService.duration} min</p>
          </>
        ) : (
          <div className="empty-preview">
            Select a service to see preview
          </div>
        )}
      </div>

    </div>
  );
}

export default Booking;