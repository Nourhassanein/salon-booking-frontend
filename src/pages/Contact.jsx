function Contact() {
  return (
    <div className="page-overlay">

      <h1 className="title">CONTACT US</h1>

      <div className="contact-grid">

        {}
        <div className="card contact-form">

          <h3>Send Us a Message</h3>

          <input type="text" placeholder="Full Name" className="form-control" />
          <input type="email" placeholder="Email Address" className="form-control" />
          <input type="text" placeholder="Subject" className="form-control" />
          <textarea placeholder="Your Message" className="form-control"></textarea>

          <button className="btn">Send Message</button>

        </div>

        {}
        <div className="card contact-info">

          <h3>📍 Location</h3>
          <p>Tyr, Lebanon</p>
          <p>Beauty District, Salon Street</p>

          <h3>📞 Phone</h3>
          <p>+961 71 000 000</p>

          <h3>✉ Email</h3>
          <p>contact@glowsalon.com</p>

        </div>

        {/* HOURS */}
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

    </div>
  );
}

export default Contact;