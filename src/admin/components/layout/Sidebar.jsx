import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <>
      <style>{`
        .sidebar {
          width: 240px;
          height: 100vh;
          position: fixed;
          top: 0;
          left: 0;

          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(12px);

          color: white;
          padding: 20px;
          border-right: 1px solid rgba(255, 255, 255, 0.08);

          display: flex;
          flex-direction: column;
          box-shadow: 5px 0 25px rgba(0, 0, 0, 0.6);
        }

        .sidebar h3 {
          color: #f5d6a0;
          font-weight: 700;
          text-align: center;
          margin-bottom: 30px;
          letter-spacing: 1px;
        }

        .sidebar .nav-link {
          color: white;
          padding: 12px 15px;
          margin-bottom: 10px;
          border-radius: 10px;
          text-decoration: none;

          font-weight: 500;
          transition: 0.3s ease;

          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sidebar .nav-link:hover {
          background: rgba(245, 214, 160, 0.15);
          color: #f5d6a0;
          transform: translateX(5px);
        }

        .sidebar .nav-link.active {
          background: #f5d6a0;
          color: black;
          font-weight: 600;
          box-shadow: 0 0 12px rgba(245, 214, 160, 0.6);
        }
      `}</style>

      <div className="sidebar">

        <h3>Glow Salon</h3>

        <NavLink to="/admin" className="nav-link">
          📊 Dashboard
        </NavLink>

        <NavLink to="/admin/services" className="nav-link">
          💎 Services
        </NavLink>

        <NavLink to="/admin/bookings" className="nav-link">
          📅 Bookings
        </NavLink>
        {}
        <NavLink to="/admin/schedules" className="nav-link">
          ⏰ Schedules
        </NavLink>
         <NavLink to="/admin/contact" className="nav-link">
         ✉ Contact Inbox
        </NavLink>
        <NavLink to="/admin/customers" className="nav-link">
          👤 Customers
        </NavLink>

      </div>
    </>
  );
}