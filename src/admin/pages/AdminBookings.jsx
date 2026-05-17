import { useEffect, useState } from "react";
import api from "../../api/api";

function AdminBookings() {

  const [bookings, setBookings] = useState([]);

  const [snackbar, setSnackbar] = useState({
    show: false,
    message: "",
    type: ""
  });

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    api.get("/admin/bookings")
      .then((res) => setBookings(res.data || []))
      .catch((err) => console.log(err));
  };

  const showSnackbar = (message, type) => {

    setSnackbar({
      show: true,
      message,
      type
    });

    setTimeout(() => {
      setSnackbar({
        show: false,
        message: "",
        type: ""
      });
    }, 3000);

  };

  const updateStatus = async (id, status) => {

    try {

      await api.put(`/admin/bookings/${id}`, { status });

      load();

      if (status === "confirmed") {
        showSnackbar("Booking confirmed successfully", "success");
      }

      if (status === "cancelled") {
        showSnackbar("Booking cancelled successfully", "danger");
      }

      if (status === "pending") {
        showSnackbar("Booking changed to pending", "pending");
      }

    } catch (err) {
      console.log(err);
    }

  };

  const deleteBooking = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/admin/bookings/${id}`);

      load();

      showSnackbar("Booking deleted successfully", "danger");

    } catch (err) {
      console.log(err);
    }

  };

  return (
    <div className="page-overlay">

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
          transition: 0.3s;
        }

        .success {
          background: #2ecc71;
          color: white;
        }

        .danger {
          background: #e74c3c;
          color: white;
        }

        .pending-btn {
          background: #f1c40f;
          color: black;
        }

        .table-btn:hover {
          opacity: 0.8;
        }
        .status {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: bold;
          text-transform: capitalize;
        }

        .confirmed-status {
          background: rgba(46,204,113,0.2);
          color: #2ecc71;
        }

        .cancelled-status {
          background: rgba(231,76,60,0.2);
          color: #ff7675;
        }

        .pending-status {
          background: rgba(241,196,15,0.2);
          color: #f1c40f;
        }
        .snackbar {
          position: fixed;
          bottom: 30px;
          right: 30px;
          padding: 14px 22px;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          z-index: 9999;
          animation: fadeIn 0.3s ease;
        }

        .snackbar.success {
          background: #2ecc71;
        }

        .snackbar.danger {
          background: #e74c3c;
        }

        .snackbar.pending {
          background: #f1c40f;
          color: black;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

      `}</style>

      {}

      {snackbar.show && (
        <div className={`snackbar ${snackbar.type}`}>
          {snackbar.message}
        </div>
      )}

      <h1 className="title">Bookings</h1>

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

              <td>
                <span className={`status ${b.status}-status`}>
                  {b.status}
                </span>
              </td>

              <td>

                <button
                  className="table-btn success"
                  onClick={() => updateStatus(b.id, "confirmed")}
                >
                  Confirm
                </button>

                <button
                  className="table-btn pending-btn"
                  onClick={() => updateStatus(b.id, "pending")}
                >
                  Pending
                </button>

                <button
                  className="table-btn danger"
                  onClick={() => updateStatus(b.id, "cancelled")}
                >
                  Cancel
                </button>

                <button
                  className="table-btn danger"
                  onClick={() => deleteBooking(b.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AdminBookings;