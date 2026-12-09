import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { CampusEvent } from "../types/campus-event";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { EventDetail } from "../components/events/EventDetail";

export function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!id) {
      setError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError("");
    getEventById(id)
      .then((data) => setEvent(data))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  if (error || !event) {
    return (
      <>
        <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>Etkinlik bulunamadı</h2>
        <div
          role="alert"
          style={{
            backgroundColor: "#fdecea",
            color: "#b71c1c",
            border: "1px solid #f5c6cb",
            padding: "10px 12px",
            borderRadius: "4px",
            marginBottom: "14px",
          }}
        >
          {error || "Kayıt bulunamadı."}
        </div>
        <button onClick={() => navigate("/events")} className="btn-theme">
          Etkinliklere dön
        </button>
      </>
    );
  }

  return <EventDetail event={event} />;
}
