import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";

const DEFAULT_CATEGORIES = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

export function EventsPage() {
  const { events, loading, error, fetchEvents } = useEvents();

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchEvents({ search: searchText, category });
  }, [searchText, category, fetchEvents]);

  return (
    <>
      <div className="filter-box">
        <div style={{ flex: 2 }}>
          <label style={{ display: "block", marginBottom: "4px", fontSize: "12px" }}>Etkinlik ara</label>
          <input
            type="text"
            placeholder="Örn. atölye, kariyer"
            className="input-field"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label style={{ display: "block", marginBottom: "4px", fontSize: "12px" }}>Kategori</label>
          <select className="select-field" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Tümü</option>
            {DEFAULT_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {loading && <p>Yükleniyor...</p>}

      {!loading && error && (
        <div
          role="alert"
          style={{
            backgroundColor: "#fdecea",
            color: "#b71c1c",
            border: "1px solid #f5c6cb",
            padding: "10px 12px",
            borderRadius: "4px",
            margin: "12px 0",
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && events.length === 0 && (
        <p style={{ marginTop: "12px" }}>Henüz etkinlik yok.</p>
      )}

      {!loading && !error && events.length > 0 && (
        <>
          <p style={{ color: "#6c757d", fontSize: "13px", margin: "10px 0" }}>
            {events.length} etkinlik listeleniyor.
          </p>

          <div className="events-grid">
            {events.map((ev) => {
              const cap = ev.capacity ?? ev.quota;
              return (
                <div key={ev._id} className="event-card">
                  <div>
                    <h3>{ev.title}</h3>
                    <span className="badge">{ev.category}</span>
                    <p>
                      <strong>Tarih:</strong> {ev.date}{ev.time ? `, ${ev.time}` : ""}
                    </p>
                    <p><strong>Yer:</strong> {ev.location}</p>
                    {cap !== undefined && <p><strong>Kontenjan:</strong> {cap} kişi</p>}
                    <p style={{ marginTop: "6px", color: "#6c757d" }}>{ev.description}</p>
                  </div>
                  <Link to={`/events/${ev._id}`} className="btn-detail">Detayları gör</Link>
                </div>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
