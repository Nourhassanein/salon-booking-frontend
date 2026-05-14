import { useEffect, useState } from "react";
import api from "../../api/api";

function Customers() {

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    api.get("/admin/customers")
      .then((res) => setCustomers(res.data || []))
      .catch((err) => console.log(err));
  };

  const filtered = customers.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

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

        .search-box {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }

        .search-box input {
          padding: 12px;
          width: 320px;
          border-radius: 10px;
          border: none;
          outline: none;
        }

        .customer-table {
          width: 100%;
          border-collapse: collapse;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(12px);
          border-radius: 12px;
          overflow: hidden;
        }

        .customer-table th,
        .customer-table td {
          padding: 14px;
          text-align: left;
        }

        .customer-table th {
          background: rgba(245, 214, 160, 0.2);
          color: #f5d6a0;
        }

        .customer-table tr {
          transition: 0.3s;
        }

        .customer-table tr:hover {
          background: rgba(255,255,255,0.08);
        }

        .empty {
          text-align: center;
          margin-top: 40px;
          opacity: 0.7;
        }
      `}</style>

      <h1 className="title">Customers</h1>

      {}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {}
      {filtered.length > 0 ? (
        <table className="customer-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
              </tr>
            ))}
          </tbody>

        </table>
      ) : (
        <div className="empty">
          No customers found 👤
        </div>
      )}

    </div>
  );
}

export default Customers;