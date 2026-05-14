
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const role = localStorage.getItem("role");

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    navigate("/login");

  };

  return (

    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">

      <div className="container">

        {}
        <Link
          className="navbar-brand brand-logo"
          to="/"
        >
          GLOW <span>SALON MANAGER</span>
        </Link>

        {}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {}
        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          {}
          <ul className="navbar-nav mx-auto text-center">

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/about"
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/services"
              >
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/booking"
              >
                Booking
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/contact"
              >
                Contact
              </Link>
            </li>

            {}
            {token && role === "admin" && (

              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/admin"
                >
                  Admin
                </Link>
              </li>

            )}

          </ul>

          {}
          <div className="nav-actions">

            {!token ? (

              <>

                <Link
                  to="/login"
                  className="btn signin-btn"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn get-started"
                >
                  Register
                </Link>

              </>

            ) : (

              <button
                className="btn get-started"
                onClick={logout}
              >
                Logout
              </button>

            )}

          </div>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;