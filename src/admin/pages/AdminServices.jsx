import { useEffect, useState } from "react";
import api from "../../api/api";

function AdminServices() {

  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addService = async () => {
    try {
      await api.post("/services", form);

      setForm({
        name: "",
        description: "",
        price: "",
        duration: "",
        category: "",
        image: ""
      });

      setShowForm(false);
      load();

    } catch (err) {
      console.log(err);
    }
  };

  const deleteService = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      load();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="page-overlay">

      {}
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

        .add-btn {
          display: block;
          margin: 0 auto 25px;
          padding: 12px 20px;
          border: none;
          border-radius: 10px;
          background: #f5d6a0;
          color: black;
          font-weight: 700;
          cursor: pointer;
          transition: 0.3s;
        }

        .add-btn:hover {
          transform: scale(1.05);
          background: white;
        }

        /* GRID */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        /* CARD */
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

      
        .table-btn {
          margin-top: 10px;
          padding: 6px 10px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }

        .danger {
          background: #e74c3c;
          color: white;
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
      `}</style>

      {}
      <h1 className="title">Services</h1>

      {}
      <button className="add-btn" onClick={() => setShowForm(true)}>
        + Add Service
      </button>

      {}
      {showForm && (
        <div className="modal">

          <div className="modal-content">

            <h3>Add Service</h3>

            <input name="name" placeholder="Name" onChange={handleChange} />
            <input name="description" placeholder="Description" onChange={handleChange} />
            <input name="price" placeholder="Price" onChange={handleChange} />
            <input name="duration" placeholder="Duration" onChange={handleChange} />
            <input name="category" placeholder="Category" onChange={handleChange} />
            <input name="image" placeholder="Image URL" onChange={handleChange} />

            <button className="save-btn" onClick={addService}>
              Save
            </button>

            <button className="cancel-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>

          </div>

        </div>
      )}

      {}
      <div className="services-grid">

        {services.map((s) => (
          <div className="service-card" key={s.id}>

            <h3>{s.name}</h3>
            <p>{s.category}</p>
            <p>${s.price}</p>

            <button
              className="table-btn danger"
              onClick={() => deleteService(s.id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default AdminServices;