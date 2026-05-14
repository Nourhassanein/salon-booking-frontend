import { useEffect, useState } from "react";
import api from "../../api/api";

function AdminBookings() {

  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);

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
    load();
  }, []);

  const load = () => {
    api.get("/admin/bookings")
      .then((res) => setBookings(res.data || []))
      .catch((err) => console.log(err));
  };

  const updateStatus = async (id, status) => {
    await api.put(`/admin/bookings/${id}`, { status });
    load();
  };

  const deleteBooking = async (id) => {
    await api.delete(`/admin/bookings/${id}`);
    load();
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBooking = async () => {
    try {
      await api.post("/bookings", form);
      setShowForm(false);
      setForm({
        customer_name: "",
        phone: "",
        email: "",
        service_id: "",
        booking_date: "",
        booking_time: "",
        notes: ""
      });
      load();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="page-overlay">

      {}
      <style>{`
        .page-overlay {
          min-height: 100vh;
          padding: 100px 40px 40px 280px;
          background: rgba(0,0,0,0.65);
          color: white;
        }

        .title {
          text-align: center;
          font-size: 40px;
          margin-bottom: 20px;
          color: #f5d6a0;
        }

        .add-btn {
          display: block;
          margin: 0 auto 20px;
        }

        .booking-table {
          width: 100%;
          border-collapse: collapse;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          overflow: hidden;
        }

        .booking-table th,
        .booking-table td {
          padding: 12px;
          text-align: center;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          color: white;
        }

        .booking-table th {
          background: rgba(245,214,160,0.2);
          color: #f5d6a0;
        }

        .table-btn {
          padding: 6px 10px;
          margin: 2px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }

        .success {
          background: #2ecc71;
          color: white;
        }

        .danger {
          background: #e74c3c;
          color: white;
        }

        .table-btn:hover {
          opacity: 0.8;
        }

        /* MODAL */
        .modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
        }

        .modal-content {
          background: white;
          padding: 20px;
          border-radius: 12px;
          width: 400px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .modal-content input,
        .modal-content textarea {
          padding: 8px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }
      `}</style>

      {}
      <h1 className="title">Bookings</h1>

      {}
      <button className="btn add-btn" onClick={() => setShowForm(true)}>
        + Add Booking
      </button>

      {}
      <table className="booking-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>

              <td>{b.customer_name}</td>
              <td>{b.service_name}</td>
              <td>{b.booking_date}</td>
              <td>{b.booking_time}</td>
              <td>{b.status}</td>

              <td>
                <button className="table-btn success"
                  onClick={() => updateStatus(b.id, "confirmed")}
                >
                  Confirm
                </button>

                <button className="table-btn danger"
                  onClick={() => updateStatus(b.id, "cancelled")}
                >
                  Cancel
                </button>

                <button className="table-btn danger"
                  onClick={() => deleteBooking(b.id)}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

      {}
      {showForm && (
        <div className="modal">

          <div className="modal-content">

            <h3>Add Booking</h3>

            <input name="customer_name" placeholder="Name" onChange={handleChange} />
            <input name="phone" placeholder="Phone" onChange={handleChange} />
            <input name="email" placeholder="Email" onChange={handleChange} />
            <input name="service_id" placeholder="Service ID" onChange={handleChange} />
            <input type="date" name="booking_date" onChange={handleChange} />
            <input type="time" name="booking_time" onChange={handleChange} />
            <textarea name="notes" placeholder="Notes" onChange={handleChange} />

            <button className="btn" onClick={addBooking}>
              Save
            </button>

            <button className="btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default AdminBookings;