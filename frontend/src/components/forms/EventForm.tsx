import React, { useState, useEffect } from "react";
import type { CampusEvent, EventFormData } from "../../types/campus-event";
import { validateEvent, type EventFormErrors } from "../../utils/validate-event";
import { apiDateToInput } from "../../utils/format-date";

interface EventFormProps {
  initialData?: EventFormData | CampusEvent;
  submitText?: string;
  submitting?: boolean;
  serverError?: string;
  onSubmit: (data: EventFormData) => Promise<void> | void;
}

export function EventForm({
  initialData,
  submitText = "Kaydet",
  submitting = false,
  serverError = "",
  onSubmit,
}: EventFormProps) {
  const [data, setData] = useState<EventFormData>({
    title: initialData?.title || "",
    category: initialData?.category || "",
    date: initialData?.date ? apiDateToInput(initialData.date) : "",
    time: initialData?.time || "",
    location: initialData?.location || "",
    capacity: initialData?.capacity ?? initialData?.quota ?? 50,
    description: initialData?.description || "",
  });

  const [errors, setErrors] = useState<EventFormErrors>({});

  useEffect(() => {
    if (initialData) {
      setData({
        title: initialData.title || "",
        category: initialData.category || "",
        date: initialData.date ? apiDateToInput(initialData.date) : "",
        time: initialData.time || "",
        location: initialData.location || "",
        capacity: initialData.capacity ?? initialData.quota ?? 50,
        description: initialData.description || "",
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: name === "capacity" ? (value === "" ? undefined : Number(value)) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const found = validateEvent(data);
    setErrors(found);

    if (Object.keys(found).length === 0) {
      await onSubmit(data);
    }
  };

  return (
    <div className="form-card">
      {serverError && (
        <div
          role="alert"
          style={{
            backgroundColor: "#fdecea",
            color: "#b71c1c",
            border: "1px solid #f5c6cb",
            padding: "10px 12px",
            borderRadius: "4px",
            marginBottom: "14px",
            fontSize: "13.5px",
          }}
        >
          {serverError}
        </div>
      )}

      <form noValidate onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="title" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Etkinlik Adı
          </label>
          <input
            id="title"
            type="text"
            name="title"
            className={`input-field ${errors.title ? "error" : ""}`}
            aria-invalid={errors.title ? true : undefined}
            value={data.title}
            onChange={handleChange}
          />
          {errors.title && <span className="hata-metni error-text">{errors.title}</span>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="category" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Kategori
          </label>
          <select
            id="category"
            name="category"
            className={`select-field ${errors.category ? "error" : ""}`}
            aria-invalid={errors.category ? true : undefined}
            value={data.category}
            onChange={handleChange}
          >
            <option value="">Seçiniz</option>
            <option value="Seminer">Seminer</option>
            <option value="Atölye">Atölye</option>
            <option value="Söyleşi">Söyleşi</option>
            <option value="Yarışma">Yarışma</option>
          </select>
          {errors.category && <span className="hata-metni error-text">{errors.category}</span>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="date" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Tarih
          </label>
          <input
            id="date"
            type="date"
            name="date"
            className={`input-field ${errors.date ? "error" : ""}`}
            aria-invalid={errors.date ? true : undefined}
            value={data.date}
            onChange={handleChange}
          />
          {errors.date && <span className="hata-metni error-text">{errors.date}</span>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="time" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Saat
          </label>
          <input
            id="time"
            type="time"
            name="time"
            className="input-field"
            value={data.time || ""}
            onChange={handleChange}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="location" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Yer
          </label>
          <input
            id="location"
            type="text"
            name="location"
            className={`input-field ${errors.location ? "error" : ""}`}
            aria-invalid={errors.location ? true : undefined}
            value={data.location}
            onChange={handleChange}
          />
          {errors.location && <span className="hata-metni error-text">{errors.location}</span>}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="capacity" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Kontenjan
          </label>
          <input
            id="capacity"
            type="number"
            name="capacity"
            className={`input-field ${errors.capacity ? "error" : ""}`}
            aria-invalid={errors.capacity ? true : undefined}
            value={data.capacity ?? ""}
            onChange={handleChange}
          />
          {errors.capacity && <span className="hata-metni error-text">{errors.capacity}</span>}
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label htmlFor="description" style={{ display: "block", marginBottom: "3px", fontSize: "13px" }}>
            Açıklama
          </label>
          <textarea
            id="description"
            name="description"
            className={`textarea-field ${errors.description ? "error" : ""}`}
            aria-invalid={errors.description ? true : undefined}
            rows={3}
            value={data.description}
            onChange={handleChange}
          />
          {errors.description && <span className="hata-metni error-text">{errors.description}</span>}
        </div>

        <button type="submit" className="btn-theme" disabled={submitting}>
          {submitting ? "Gönderiliyor..." : submitText}
        </button>
      </form>
    </div>
  );
}

export default EventForm;
