import { useState } from "react";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="page-overlay">

      <h1 className="title">ABOUT GLOW SALON</h1>

      <div className="about-container">

        {}
        <div className="card">

          <p>
            Glow Salon delivers premium beauty services with luxury care and modern styling.
          </p>

          <h3>Our Mission</h3>

          <p>
            To provide a relaxing, elegant and personalized beauty experience for every client.
          </p>

          {}
          <button
            className="btn"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Hide Details" : "Why Choose Us"}
          </button>

          {showMore && (
            <div style={{ marginTop: "15px", lineHeight: "1.6" }}>
              <p>✔ Professional certified staff</p>
              <p>✔ Premium beauty products</p>
              <p>✔ Luxury spa environment</p>
              <p>✔ Personalized customer care</p>
            </div>
          )}

        </div>

        {}
        <div className="about-images">

          <img src="/images/team.jpg" className="circle" alt="team" />
          <img src="/images/facial.jpg" className="circle small" alt="facial" />
          <img src="/images/hair.jpg" className="circle small" alt="hair" />

        </div>

      </div>

    </div>
  );
}

export default About;