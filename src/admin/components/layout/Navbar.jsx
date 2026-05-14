import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <>
      {}
      <style>{`
        .admin-navbar {
          position: fixed;
          top: 0;
          left: 240px; /* matches sidebar width */
          right: 0;

          height: 60px;
          padding: 0 20px;

          display: flex;
          align-items: center;
          justify-content: space-between;

          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(12px);

          color: white;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          z-index: 1000;
        }

        .admin-navbar h4 {
          margin: 0;
          font-weight: 700;
          color: #f5d6a0;
          letter-spacing: 1px;
        }

        .admin-navbar button {
          background: #e74c3c;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        .admin-navbar button:hover {
          background: #ff5c4d;
          transform: scale(1.05);
        }
      `}</style>

      {}
      <div className="admin-navbar">

        <h4>Salon Dashboard</h4>

        <button onClick={logout}>
          Logout
        </button>

      </div>
    </>
  );
}