import { useEffect, useState } from "react";
import api from "../../api/api";

function AdminContactMessages() {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await api.get("/contact");
      setMessages(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteMessage = async (id) => {
    try {
      await api.delete(`/contact/${id}`);
      load();
      setSelected(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="page">

      <style>{`
        .page {
          min-height: 100vh;
          padding: 100px 40px 40px 280px;
          background: rgba(0,0,0,0.65);
          color: white;
        }

        .title {
          text-align: center;
          font-size: 38px;
          color: #f5d6a0;
          margin-bottom: 20px;
        }

        .inbox {
          display: flex;
          gap: 20px;
          height: 75vh;
        }

        /* LEFT LIST */
        .list {
          width: 35%;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          overflow-y: auto;
        }

        .item {
          padding: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          cursor: pointer;
          transition: 0.2s;
        }

        .item:hover {
          background: rgba(245,214,160,0.1);
        }

        .item.active {
          background: rgba(245,214,160,0.25);
        }

        .item h4 {
          margin: 0;
          color: #f5d6a0;
        }

        .item p {
          margin: 5px 0 0;
          font-size: 13px;
          opacity: 0.8;
        }

        /* RIGHT VIEW */
        .preview {
          flex: 1;
          background: rgba(255,255,255,0.05);
          border-radius: 12px;
          padding: 20px;
        }

        .preview h3 {
          color: #f5d6a0;
          margin-bottom: 10px;
        }

        .meta {
          font-size: 14px;
          opacity: 0.8;
          margin-bottom: 10px;
        }

        .message-box {
          margin-top: 20px;
          line-height: 1.6;
        }

        .empty {
          text-align: center;
          margin-top: 100px;
          opacity: 0.6;
        }

        .actions {
          margin-top: 20px;
          display: flex;
          gap: 10px;
        }

        .btn {
          padding: 8px 14px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
        }

        .delete {
          background: #e74c3c;
          color: white;
        }

        .back {
          background: #3498db;
          color: white;
        }
      `}</style>

      <h1 className="title">Contact Inbox</h1>

      <div className="inbox">

        {}
        <div className="list">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`item ${selected?.id === msg.id ? "active" : ""}`}
              onClick={() => setSelected(msg)}
            >
              <h4>{msg.full_name}</h4>
              <p>{msg.subject}</p>
              <p>{msg.email}</p>
            </div>
          ))}
        </div>

        {}
        <div className="preview">
          {!selected ? (
            <div className="empty">
              Select a message to view details
            </div>
          ) : (
            <>
              <h3>{selected.subject}</h3>

              <div className="meta">
                From: {selected.full_name} <br />
                Email: {selected.email} <br />
                Date: {selected.created_at}
              </div>

              <div className="message-box">
                {selected.message}
              </div>

              <div className="actions">
                <button
                  className="btn delete"
                  onClick={() => deleteMessage(selected.id)}
                >
                  Delete
                </button>

                <button
                  className="btn back"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminContactMessages;