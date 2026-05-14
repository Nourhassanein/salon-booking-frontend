import { useEffect, useState } from "react";
import api from "../../api/api";

function Admin() {

  const [stats, setStats] = useState({
    totalServices: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0
  });

  useEffect(() => {
    api.get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.log("API ERROR:", err));
  }, []);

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
          font-weight: 700;
          margin-bottom: 40px;
          color: #f5d6a0;
          letter-spacing: 2px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
        }

        .card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(14px);

          padding: 25px;
          border-radius: 18px;
          text-align: center;

          transition: 0.3s ease;
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        }

        .card:hover {
          transform: translateY(-6px);
          background: rgba(255,255,255,0.12);
        }

        .card h2 {
          font-size: 36px;
          margin-bottom: 10px;
          color: #f5d6a0;
        }

        .card p {
          font-size: 16px;
          opacity: 0.9;
        }
      `}</style>

      {}
      <h1 className="title">Admin Dashboard</h1>

      {}
      <div className="services-grid">

        <div className="card">
          <h2>{stats.totalServices}</h2>
          <p>Services</p>
        </div>

        <div className="card">
          <h2>{stats.totalBookings}</h2>
          <p>Bookings</p>
        </div>

        <div className="card">
          <h2>{stats.pendingBookings}</h2>
          <p>Pending</p>
        </div>

        <div className="card">
          <h2>{stats.confirmedBookings}</h2>
          <p>Confirmed</p>
        </div>

      </div>

    </div>
  );
}

export default Admin;