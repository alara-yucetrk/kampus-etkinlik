import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../api/client";

export function AdminPage() {
  const { events, loading, error, fetchEvents, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [actionError, setActionError] = useState<string>("");

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setActionError("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getApiErrorMessage(err));
    }
  }

  return (
    <>
      <h2 style={{ fontSize: "18px", marginBottom: "10px" }}>Etkinlik Yönetimi</h2>
      <Link
        to="/admin/new"
        className="btn-theme"
        style={{ display: "inline-block", textDecoration: "none", marginBottom: "12px" }}
      >
        + Yeni etkinlik
      </Link>

      {(error || actionError) && (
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
          {actionError || error}
        </div>
      )}

      {loading && <p>Yükleniyor...</p>}

      {!loading && !error && events.length === 0 && <p>Henüz etkinlik yok.</p>}

      {!loading && !error && events.length > 0 && (
        <table className="admin-table tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => {
              const isOwner = Boolean(user && ev.owner && user._id === ev.owner);
              return (
                <tr key={ev._id}>
                  <td data-baslik="Etkinlik">{ev.title}</td>
                  <td data-baslik="Tarih">{ev.date}</td>
                  <td data-baslik="Kategori">{ev.category}</td>
                  <td data-baslik="İşlemler" className="islemler">
                    {isOwner ? (
                      <>
                        <Link
                          to={`/admin/edit/${ev._id}`}
                          className="btn-sm-edit"
                          style={{ textDecoration: "none", display: "inline-block" }}
                        >
                          Düzenle
                        </Link>
                        <button
                          onClick={() => handleDelete(ev._id, ev.title)}
                          className="btn-sm-delete buton-sil"
                        >
                          Sil
                        </button>
                      </>
                    ) : (
                      <span style={{ color: "#6c757d", fontSize: "12.5px" }}>Başkasına ait</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}
