import { useState, useEffect } from "react";
import api from "../api/api";

function Booking() {
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    const fetchData = async () => {
      try {
        const [servicesRes, bookingsRes] = await Promise.all([
          api.get("/services"),
          api.get("/bookings")
        ]);

        setServices(Array.isArray(servicesRes.data) ? servicesRes.data : []);
        setBookings(Array.isArray(bookingsRes.data) ? bookingsRes.data : []);
      } catch (err) {
        console.log(err);
        setError("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/bookings", form);
      alert("Booking submitted successfully");

      // refresh bookings after submit
      const res = await api.get("/bookings");
      setBookings(Array.isArray(res.data) ? res.data : []);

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

  if (loading) return <h3>Loading...</h3>;
  if (error) return <h3>{error}</h3>;

  return (
    <div className="page-overlay">

      <h2 className="title">Booking System</h2>

      {}
      <form className="card" onSubmit={submit}>

        <input
          className="form-control"
          name="customer_name"
          placeholder="Full Name"
          value={form.customer_name}
          onChange={handleChange}
          required
        />

        <input
          className="form-control"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          className="form-control"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <select
          className="form-control"
          name="service_id"
          value={form.service_id}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          className="form-control"
          type="date"
          name="booking_date"
          value={form.booking_date}
          onChange={handleChange}
          required
        />

        <input
          className="form-control"
          type="time"
          name="booking_time"
          value={form.booking_time}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control"
          name="notes"
          placeholder="Notes"
          value={form.notes}
          onChange={handleChange}
        />

        <button className="btn" type="submit">
          Book Now
        </button>
      </form>

      {}
      <div className="summary-box">
        <table className="booking-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Service</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.customer_name}</td>
                  <td>{b.phone}</td>

                  <td>
                    {services.find((s) => s.id === b.service_id)?.name ||
                      b.service_id}
                  </td>

                  <td>{b.booking_date}</td>
                  <td>{b.booking_time}</td>
                  <td>{b.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No bookings found</td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Booking;