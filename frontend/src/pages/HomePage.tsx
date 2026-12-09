import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getUpcomingEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";

export function HomePage() {
  const [upcoming, setUpcoming] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError("");
    getUpcomingEvents()
      .then((list) => setUpcoming(list.slice(0, 3)))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>
        Yaklaşan {upcoming.length} Etkinlik
      </h2>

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
            marginBottom: "12px",
          }}
        >
          {error}
        </div>
      )}

      {!loading && !error && upcoming.length === 0 && <p>Henüz etkinlik yok.</p>}

      {!loading && !error && upcoming.length > 0 && (
        <div className="events-grid">
          {upcoming.map((ev) => {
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
      )}

      <div style={{ marginTop: "18px" }}>
        <button onClick={() => navigate("/events")} className="btn-theme">
          Tüm etkinlikleri gör
        </button>
      </div>
    </>
  );
}
