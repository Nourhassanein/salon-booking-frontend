import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  const services = [
    {
      title: "Hair",
      items: ["Cut & Styling", "Color Artistry", "Highlights"],
      img: "/images/hair.jpg",
    },
    {
      title: "Skincare",
      items: ["Facials", "Anti-aging", "Glow Treatment"],
      img: "/images/facial.jpg",
    },
    {
      title: "Botox & Fillers",
      items: ["Botox Treatment", "Lip Fillers", "Face Contouring"],
      img: "/images/botox.jpg",
    },
    {
      title: "Spa",
      items: ["Massage", "Aromatherapy", "Relaxation Therapy"],
      img: "/images/spa.jpg",
    },
    {
      title: "Nails",
      items: ["Manicure", "Pedicure", "Nail Art"],
      img: "/images/nails.jpg",
    },
    {
      title: "Makeup",
      items: ["Bridal Makeup", "Evening Look", "HD Makeup"],
      img: "/images/makeup.jpg",
    },
    {
      title: "Tattoo",
      items: ["Custom Tattoo Design", "Small Tattoos", "Cover-ups"],
      img: "/images/tattoo.jpg",
    },
    {
      title: "Piercing",
      items: ["Ear Piercing", "Nose Piercing", "Body Piercing"],
      img: "/images/piercing.jpg",
    },
    {
      title: "Fat Freezing",
      items: ["Cryolipolysis", "Body Sculpting", "Fat Reduction"],
      img: "/images/fatfreezing.jpg",
    },
    {
  title: "Laser & Waxing",
  items: ["Laser Hair Removal", "Full Body Wax", "Skin Rejuvenation"],
  img: "/images/laser.jpg",
  },
  ];

  return (
    <div className="page-overlay">

      <h1 className="title">OUR SERVICES</h1>

      <div className="services-grid">

        {services.map((service, index) => (
          <div className="card service-card" key={index}>

            <img
              src={service.img}
              alt={service.title}
              className="service-img"
            />

            <div>
              <h3>{service.title}</h3>

              {service.items.map((item, i) => (
                <p key={i}>• {item}</p>
              ))}

            </div>

          </div>
        ))}

      </div>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          className="btn"
          onClick={() => navigate("/booking")}
        >
          Book Appointment
        </button>
      </div>

    </div>
  );
}

export default Services;