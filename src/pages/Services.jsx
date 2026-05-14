import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
function Services() {

  const navigate = useNavigate();

  const [services, setServices] = useState([]);

  useEffect(() => {

    api.get("/services")
      .then((res) => setServices(res.data))
      .catch((err) => console.log(err));

  }, []);

 
  const groupedServices = services.reduce((acc, service) => {

    if (!acc[service.category]) {
      acc[service.category] = [];
    }

    acc[service.category].push(service);

    return acc;

  }, {});

  return (
    <div className="page-overlay">

      <h1 className="title">OUR SERVICES</h1>

      <div className="services-grid">

        {Object.entries(groupedServices).map(([category, items]) => (

          <div className="card service-card" key={category}>

            <img
              src={items[0].image}
              alt={category}
              className="service-img"
            />

            <div>

              <h3>{category}</h3>

              {items.map((service) => (

                <div
                  key={service.id}
                  style={{
                    marginBottom: "18px",
                    paddingBottom: "15px",
                    borderBottom: "1px solid rgba(255,255,255,0.15)",
                  }}
                >

                  <h5
                    style={{
                      fontWeight: "600",
                      marginBottom: "6px",
                    }}
                  >
                    {service.name}
                  </h5>

                  <p
                    style={{
                      opacity: "0.85",
                      marginBottom: "8px",
                      lineHeight: "1.6",
                    }}
                  >
                    {service.description}
                  </p>

                  <p style={{ marginBottom: "5px" }}>
                    ⏱ Duration: {service.duration} min
                  </p>

                  <p
                    style={{
                      color: "#f5d6a0",
                      fontWeight: "600",
                    }}
                  >
                    💲 ${service.price}
                  </p>

                </div>

              ))}

              <div style={{ textAlign: "center", marginTop: "20px" }}>

                <button
                  className="btn"
                  onClick={() => navigate("/booking")}
                >
                  Book Appointment
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Services;