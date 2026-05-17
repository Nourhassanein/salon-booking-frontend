import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";

import Layout from "./admin/components/layout/Layout";
import Dashboard from "./admin/pages/Admin";
import AdminServices from "./admin/pages/AdminServices";
import AdminBookings from "./admin/pages/AdminBookings";
import Customers from "./admin/pages/Customers";
import AdminSchedules from "./admin/pages/AdminSchedules";
import AdminContactMessages from "./admin/pages/AdminContactMessages";

import Register from "./pages/Register";
import Login from "./pages/Login";

function App() {
  const location = useLocation();

  const hideNavbar = location.pathname.startsWith("/admin");

  const ProtectedAdmin = ({ children }) => {
    return children;
  };

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {}
        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <Layout />
            </ProtectedAdmin>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="bookings" element={<AdminBookings />} />
          <Route path="schedules" element={<AdminSchedules />} />
          <Route path="contact" element={<AdminContactMessages />} />
          <Route path="customers" element={<Customers />} />
        </Route>

        {}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;