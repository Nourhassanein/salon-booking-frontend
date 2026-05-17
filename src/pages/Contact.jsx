import { useState } from "react";
import api from "../api/api";

function Contact() {
  const [snackbar, setSnackbar] = useState("");

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post("/contact", form);

      setSnackbar("✅ Message Sent Successfully!");

      setForm({
        full_name: "",
        email: "",
        subject: "",
        message: ""
      });

      setTimeout(() => setSnackbar(""), 3000);
    } catch (err) {
      console.log(err);
      setSnackbar("❌ Failed to send message");
    }
  };

  return (
    <div className="page-overlay">

      <h1 className="title">CONTACT US</h1>

      <div className="contact-grid">

        <div className="card contact-form">

          <h3>Send Us a Message</h3>

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            className="form-control"
            value={form.full_name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="form-control"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="form-control"
            value={form.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            className="form-control"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button className="btn" onClick={handleSubmit}>
            Send Message
          </button>

        </div>

        <div className="card contact-info">
          <h3>📍 Location</h3>
          <p>Tyr, Lebanon</p>
          <p>Beauty District, Salon Street</p>

          <h3>📞 Phone</h3>
          <p>+961 71 000 000</p>

          <h3>✉ Email</h3>
          <p>contact@glowsalon.com</p>
        </div>

        <div className="card contact-info">
          <h3>🕒 Working Hours</h3>
          <p>Monday – Friday: 9:00 AM – 8:00 PM</p>
          <p>Saturday: 10:00 AM – 6:00 PM</p>
          <p>Sunday: Closed</p>

          <h3>💎 Why Visit Us?</h3>
          <p>
            Luxury treatments, professional staff, and relaxing atmosphere.
          </p>
        </div>

      </div>

      {snackbar && (
        <div className="snackbar">
          {snackbar}
        </div>
      )}

    </div>
  );
}

export default Contact;