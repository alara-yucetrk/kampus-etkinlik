import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventForm from "../components/forms/EventForm";

export function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string>("");

  useEffect(() => {
    if (!id) {
      setLoadError("Kayıt bulunamadı.");
      setLoading(false);
      return;
    }
    setLoading(true);
    getEventById(id)
      .then((ev) => setEvent(ev))
      .catch((err) => setLoadError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Yükleniyor...</p>;

  if (loadError || !event) {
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
          {loadError || "Kayıt bulunamadı."}
        </div>
        <button onClick={() => navigate("/admin")} className="btn-theme">Yönetime dön</button>
      </>
    );
  }

  if (event.owner && user && event.owner !== user._id) {
    return (
      <>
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
          Bu etkinlik size ait değil.
        </div>
        <button onClick={() => navigate("/admin")} className="btn-theme">Yönetime dön</button>
      </>
    );
  }

  return (
    <>
      <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>Etkinlik Güncelle</h2>
      <EventForm
        initialData={event}
        submitText="Güncelle"
        submitting={submitting}
        serverError={serverError}
        onSubmit={async (data) => {
          if (!id) return;
          setSubmitting(true);
          setServerError("");
          try {
            await updateEvent(id, data);
            navigate("/admin");
          } catch (err) {
            setServerError(getApiErrorMessage(err));
          } finally {
            setSubmitting(false);
          }
        }}
      />
    </>
  );
}
