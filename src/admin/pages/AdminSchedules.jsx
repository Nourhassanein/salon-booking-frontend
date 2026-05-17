import { useEffect, useState } from "react";
import api from "../../api/api";

function AdminSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const [form, setForm] = useState({
    date: "",
    start_time: "",
    end_time: ""
  });

  const load = () => {
    api.get("/schedules")
      .then(res => setSchedules(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addSchedule = async () => {
    await api.post("/schedules", form);
    setForm({ date: "", start_time: "", end_time: "" });
    load();
  };

  const toggleAvailability = async (id, current) => {
    await api.put(`/schedules/${id}`, {
      is_available: current === 1 ? 0 : 1
    });
    load();
  };

  const deleteSchedule = async (id) => {
    await api.delete(`/schedules/${id}`);
    load();
  };
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentSchedules = schedules.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(schedules.length / itemsPerPage);

  return (
    <div className="page">

      <style>{`
        .page {
          min-height: 100vh;
          padding: 100px 40px 40px 280px;
          background: rgba(0,0,0,0.65);
          color: white;
        }

        h1 {
          text-align: center;
          color: #f5d6a0;
          margin-bottom: 25px;
          font-size: 38px;
        }

        .form-box {
          display: flex;
          gap: 10px;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        input {
          padding: 10px;
          border-radius: 8px;
          border: none;
          outline: none;
        }

        .add-btn {
          padding: 10px 18px;
          background: #f5d6a0;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }

        .add-btn:hover {
          background: white;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          overflow: hidden;
        }

        th, td {
          padding: 14px;
          text-align: center;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        th {
          background: rgba(245,214,160,0.2);
          color: #f5d6a0;
        }

        tr:hover {
          background: rgba(255,255,255,0.05);
        }

        .status {
          font-weight: bold;
        }

        .available {
          color: #2ecc71;
        }

        .booked {
          color: #e74c3c;
        }

        .btn {
          padding: 6px 12px;
          margin: 0 4px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }

        .toggle {
          background: #3498db;
          color: white;
        }

        .delete {
          background: #e74c3c;
          color: white;
        }

        .btn:hover {
          opacity: 0.8;
        }
        .pagination {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .page-btn {
          padding: 8px 12px;
          border: none;
          border-radius: 6px;
          background: #f5d6a0;
          cursor: pointer;
          font-weight: 600;
        }

        .page-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>

      <h1>Schedules</h1>

      {}
      <div className="form-box">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
        <input
          type="time"
          name="start_time"
          value={form.start_time}
          onChange={handleChange}
        />
        <input
          type="time"
          name="end_time"
          value={form.end_time}
          onChange={handleChange}
        />

        <button className="add-btn" onClick={addSchedule}>
          Add Schedule
        </button>
      </div>

      {}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentSchedules.map((s) => (
            <tr key={s.id}>
              <td>{s.date}</td>
              <td>{s.start_time}</td>
              <td>{s.end_time}</td>

              <td className={`status ${s.is_available === 1 ? "available" : "booked"}`}>
                {s.is_available === 1 ? "Available" : "Booked"}
              </td>

              <td>
                <button
                  className="btn toggle"
                  onClick={() => toggleAvailability(s.id, s.is_available)}
                >
                  Toggle
                </button>

                <button
                  className="btn delete"
                  onClick={() => deleteSchedule(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {}
      <div className="pagination">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span>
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

export default AdminSchedules;