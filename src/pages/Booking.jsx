import { useState } from "react";

function Booking() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [snackbar, setSnackbar] = useState("");

  const services = {
    Hair: [
      { name: "Cut & Styling", price: 25 },
      { name: "Balayage", price: 60 },
      { name: "Highlights", price: 80 },
    ],
    Skincare: [
      { name: "Facial", price: 40 },
      { name: "Anti-aging", price: 70 },
      { name: "Glow Treatment", price: 50 },
    ],
    Spa: [
      { name: "Massage", price: 35 },
      { name: "Aromatherapy", price: 45 },
    ],
    Nails: [
      { name: "Manicure", price: 20 },
      { name: "Pedicure", price: 25 },
      { name: "Nail Art", price: 30 },
    ],
    Botox: [
      { name: "Botox Treatment", price: 120 },
      { name: "Lip Fillers", price: 150 },
      { name: "Face Contouring", price: 180 },
    ],
    Laser: [
      { name: "Laser Hair Removal", price: 90 },
      { name: "Waxing", price: 40 },
      { name: "Skin Rejuvenation", price: 110 },
    ],
    Makeup: [
      { name: "Bridal Makeup", price: 100 },
      { name: "Evening Look", price: 60 },
      { name: "HD Makeup", price: 80 },
    ],
    Tattoo: [
      { name: "Custom Tattoo Design", price: 200 },
      { name: "Small Tattoo", price: 80 },
      { name: "Cover-up Tattoo", price: 150 },
    ],
    Piercing: [
      { name: "Ear Piercing", price: 30 },
      { name: "Nose Piercing", price: 40 },
      { name: "Body Piercing", price: 60 },
    ],
    "Fat Freezing": [
      { name: "Cryolipolysis", price: 250 },
      { name: "Body Sculpting", price: 200 },
      { name: "Fat Reduction Session", price: 180 },
    ],
  };

  const toggleService = (service) => {
    const exists = selectedServices.find((s) => s.name === service.name);

    if (exists) {
      setSelectedServices(selectedServices.filter((s) => s.name !== service.name));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const total = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const showSnackbar = (msg) => {
    setSnackbar(msg);
    setTimeout(() => setSnackbar(""), 3000);
  };

  const handleConfirm = () => {
    if (!selectedCategory || selectedServices.length === 0 || !selectedStaff || !selectedDate) {
      showSnackbar("⚠ Please complete all booking fields");
      return;
    }

    showSnackbar(`✅ Booking Confirmed - Total $${total}`);

    setSelectedCategory("");
    setSelectedServices([]);
    setSelectedStaff("");
    setSelectedDate("");
  };

  return (
    <div className="page-overlay">

      <h1 className="title">BOOK YOUR APPOINTMENT</h1>

      <div className="booking-grid">

        {/* CATEGORY */}
        <div className="card">
          <h4>Select Category</h4>

          {Object.keys(services).map((cat) => (
            <button
              key={cat}
              className={`btn ${selectedCategory === cat ? "active-btn" : ""}`}
              onClick={() => {
                setSelectedCategory(cat);
                setSelectedServices([]);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {}
        <div className="card">
          <h4>Select Services</h4>

          {!selectedCategory && <p>Please select category first</p>}

          {selectedCategory &&
            services[selectedCategory].map((srv) => {
              const selected = selectedServices.find((s) => s.name === srv.name);

              return (
                <button
                  key={srv.name}
                  className={`btn ${selected ? "active-btn" : ""}`}
                  onClick={() => toggleService(srv)}
                >
                  {srv.name} — ${srv.price}
                </button>
              );
            })}
        </div>

        {}
        <div className="card">
          <h4>Select Staff</h4>

          {["Sarah", "Alex", "Emily"].map((staff) => (
            <button
              key={staff}
              className={`btn ${selectedStaff === staff ? "active-btn" : ""}`}
              onClick={() => setSelectedStaff(staff)}
            >
              {staff}
            </button>
          ))}
        </div>

        {}
        <div className="card">
          <h4>Select Date</h4>

          <input
            type="date"
            className="form-control"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

      </div>

      {}
      <div className="card summary-box">
        <h3>Booking Summary</h3>

        <p><b>Category:</b> {selectedCategory || "Not selected"}</p>
        <p><b>Services:</b> {selectedServices.length ? selectedServices.map(s => s.name).join(", ") : "Not selected"}</p>
        <p><b>Total:</b> ${total}</p>
        <p><b>Staff:</b> {selectedStaff || "Not selected"}</p>
        <p><b>Date:</b> {selectedDate || "Not selected"}</p>
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button className="btn" onClick={handleConfirm}>
          Confirm Booking
        </button>
      </div>

      {snackbar && <div className="snackbar">{snackbar}</div>}
    </div>
  );
}

export default Booking;