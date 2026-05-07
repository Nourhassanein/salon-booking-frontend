import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero-section">
      <div className="hero-content text-center">

        <h1>ELEVATE YOUR SALON EXPERIENCE</h1>

        <p>
          Luxury beauty care, modern styling, and premium salon management
          designed for perfection.
        </p>

        <div style={{ marginTop: "30px" }}>
          <button
            className="btn"
            onClick={() => navigate("/booking")}
          >
            Book Appointment
          </button>
        </div>

      </div>
    </div>
  );
}

export default Home;