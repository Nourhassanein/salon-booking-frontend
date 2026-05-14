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
function App() {

  const location = useLocation();


  const hideNavbar = location.pathname.startsWith("/admin");

 
  const ProtectedAdmin = ({ children }) => {
    return children; // ✅ NO LOGIN BLOCK (doctor mode)
  };

  return (
    <>

      {}
      {!hideNavbar && <Navbar />}

      <Routes>

        {}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
       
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
          <Route path="customers" element={<Customers />} />

        </Route>

        {}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>

    </>
  );
}

export default App;