import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import EventForm from "../components/forms/EventForm";
import type { EventFormData } from "../types/campus-event";
import { getApiErrorMessage } from "../api/client";

export function AddEventPage() {
  const emptyForm: EventFormData = {
    title: "",
    category: "",
    date: "",
    time: "",
    location: "",
    capacity: 50,
    description: "",
  };

  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  return (
    <>
      <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>Etkinlik Ekle</h2>
      <EventForm
        initialData={emptyForm}
        submitText="Kaydet"
        submitting={submitting}
        serverError={serverError}
        onSubmit={async (data) => {
          setSubmitting(true);
          setServerError("");
          try {
            await addEvent(data);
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
