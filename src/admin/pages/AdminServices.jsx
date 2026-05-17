import { useEffect, useState } from "react";
import api from "../../api/api";

function AdminServices() {

  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [viewMode, setViewMode] = useState("cards");

  const [snackbar, setSnackbar] = useState({
    show: false,
    message: "",
    type: ""
  });

  const [editingId, setEditingId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const servicesPerPage = 6;

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: "",
    category: "",
    image: ""
  });

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    api.get("/services")
      .then((res) => setServices(res.data || []))
      .catch((err) => console.log(err));
  };

  const showSnackbar = (message, type) => {

    setSnackbar({
      show: true,
      message,
      type
    });

    setTimeout(() => {
      setSnackbar({
        show: false,
        message: "",
        type: ""
      });
    }, 3000);

  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addService = async () => {

    if (
      !form.name ||
      !form.description ||
      !form.price ||
      !form.duration ||
      !form.category ||
      !form.image
    ) {

      showSnackbar("Please fill all required fields", "danger");
      return;

    }

    try {

      if (editingId) {

        await api.put(`/services/${editingId}`, form);

        showSnackbar("Service updated successfully", "success");

      } else {

        await api.post("/services", form);

        showSnackbar("Service added successfully", "success");

      }

      setForm({
        name: "",
        description: "",
        price: "",
        duration: "",
        category: "",
        image: ""
      });

      setEditingId(null);
      setShowForm(false);
      load();

    } catch (err) {
      console.log(err);
      showSnackbar("Failed to save service", "danger");
    }

  };

  const editService = (service) => {

    setEditingId(service.id);

    setForm({
      name: service.name,
      description: service.description,
      price: service.price,
      duration: service.duration,
      category: service.category,
      image: service.image
    });

    setShowForm(true);

  };

  const deleteService = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/services/${id}`);
      load();
      showSnackbar("Service deleted successfully", "danger");
    } catch (err) {
      console.log(err);
    }

  };

  const indexOfLastService = currentPage * servicesPerPage;
  const indexOfFirstService = indexOfLastService - servicesPerPage;

  const currentServices = services.slice(
    indexOfFirstService,
    indexOfLastService
  );

  const totalPages = Math.ceil(services.length / servicesPerPage);

  return (

    <div className="page-overlay">

      <style>{`

        .page-overlay {
          min-height: 100vh;
          padding: 100px 40px 40px 280px;
          background: rgba(0,0,0,0.65);
          color: white;
        }

        .title {
          text-align: center;
          font-size: 40px;
          color: #f5d6a0;
          margin-bottom: 20px;
        }

        .top-actions{
          display:flex;
          justify-content:center;
          align-items:center;
          gap:15px;
          flex-wrap:wrap;
          margin-bottom:25px;
        }

        .add-btn,
        .view-btn {
          padding: 12px 20px;
          border: none;
          border-radius: 10px;
          background: #f5d6a0;
          color: black;
          font-weight: 700;
          cursor: pointer;
          transition: 0.3s;
        }

        .add-btn:hover,
        .view-btn:hover {
          transform: scale(1.05);
          background: white;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }

        .service-card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          backdrop-filter: blur(12px);
          padding: 18px;
          border-radius: 15px;
          color: white;
          transition: 0.3s;
        }

        .service-card:hover {
          transform: translateY(-6px);
          background: rgba(255,255,255,0.12);
        }

        .service-image{
          width:100%;
          height:220px;
          object-fit:cover;
          border-radius:12px;
          margin-bottom:15px;
        }

        .service-card h3{
          margin-bottom:8px;
          color:#f5d6a0;
        }

        .service-card p{
          margin:5px 0;
        }

        .services-table{
          width:100%;
          border-collapse:collapse;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          border-radius:12px;
          overflow:hidden;
        }

        .services-table th,
        .services-table td{
          padding:14px;
          text-align:center;
          border-bottom:1px solid rgba(255,255,255,0.1);
          color:white;
        }

        .services-table th{
          background: rgba(245,214,160,0.2);
          color:#f5d6a0;
        }

        .table-image{
          width:80px;
          height:80px;
          object-fit:cover;
          border-radius:10px;
        }

        .table-btn {
          margin-top: 10px;
          margin-right: 8px;
          padding: 8px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition:0.3s;
        }

        .danger {
          background: #e74c3c;
          color: white;
        }

        .edit {
          background: #3498db;
          color: white;
        }

        .table-btn:hover{
          opacity:0.8;
        }

        .modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
        }

        .modal-content {
          background: white;
          padding: 20px;
          border-radius: 12px;
          width: 420px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .modal-content h3{
          color:black;
        }

        .modal-content input {
          padding: 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }

        .modal-content button {
          padding: 10px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }

        .save-btn {
          background: #2ecc71;
          color: white;
          font-weight: 600;
        }

        .cancel-btn {
          background: gray;
          color: white;
        }

        .snackbar{
          position:fixed;
          bottom:30px;
          right:30px;
          padding:14px 20px;
          border-radius:10px;
          color:white;
          font-weight:600;
          z-index:9999;
          animation:fadeIn 0.3s ease;
        }

        .success{
          background:#2ecc71;
        }

        .danger-snackbar{
          background:#e74c3c;
        }

        .pagination{
          display:flex;
          justify-content:center;
          margin-top:30px;
          gap:10px;
        }

        .page-btn{
          padding:10px 15px;
          border:none;
          border-radius:8px;
          cursor:pointer;
          font-weight:600;
          background:#f5d6a0;
        }

        @keyframes fadeIn{
          from{
            opacity:0;
            transform:translateY(20px);
          }

          to{
            opacity:1;
            transform:translateY(0);
          }
        }

      `}</style>

      {snackbar.show && (
        <div className={`snackbar ${snackbar.type === "success"
          ? "success"
          : "danger-snackbar"}`}>
          {snackbar.message}
        </div>
      )}

      <h1 className="title">Services</h1>

      <div className="top-actions">

        <button
          className="add-btn"
          onClick={() => {
            setShowForm(true);
            setEditingId(null);

            setForm({
              name: "",
              description: "",
              price: "",
              duration: "",
              category: "",
              image: ""
            });
          }}
        >
          + Add Service
        </button>

        <button
          className="view-btn"
          onClick={() =>
            setViewMode(viewMode === "cards" ? "table" : "cards")
          }
        >
          Switch to {viewMode === "cards" ? "Table" : "Cards"}
        </button>

      </div>

      {showForm && (

        <div className="modal">

          <div className="modal-content">

            <h3>
              {editingId ? "Edit Service" : "Add Service"}
            </h3>

            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
            <input name="price" placeholder="Price" value={form.price} onChange={handleChange} />
            <input name="duration" placeholder="Duration" value={form.duration} onChange={handleChange} />
            <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
            <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />

            <button
              className="save-btn"
              onClick={addService}
            >
              {editingId ? "Update" : "Save"}
            </button>

            <button
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

          </div>

        </div>

      )}

      {viewMode === "cards" ? (

        <div className="services-grid">

          {currentServices.map((s) => (

            <div className="service-card" key={s.id}>

              {}
              <img
                src={`http://localhost:5000/${s.image}`}
                alt={s.name}
                className="service-image"
              />

              <h3>{s.name}</h3>
              <p>{s.category}</p>
              <p>{s.description}</p>
              <p>${s.price}</p>
              <p>{s.duration}</p>

              <button className="table-btn edit" onClick={() => editService(s)}>
                Edit
              </button>

              <button className="table-btn danger" onClick={() => deleteService(s.id)}>
                Delete
              </button>

            </div>

          ))}

        </div>

      ) : (

        <table className="services-table">

          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {currentServices.map((s) => (

              <tr key={s.id}>

                <td>
                  <img
                    src={`http://localhost:5000/${s.image}`}
                    alt={s.name}
                    className="table-image"
                  />
                </td>

                <td>{s.name}</td>
                <td>{s.category}</td>
                <td>${s.price}</td>
                <td>{s.duration}</td>

                <td>

                  <button className="table-btn edit" onClick={() => editService(s)}>
                    Edit
                  </button>

                  <button className="table-btn danger" onClick={() => deleteService(s.id)}>
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

      <div className="pagination">

        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span style={{ paddingTop: "10px" }}>
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default AdminServices;