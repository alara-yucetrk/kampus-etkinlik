import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="nav-menu" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
        >
          Ana Sayfa
        </NavLink>
        <NavLink
          to="/events"
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
        >
          Etkinlikler
        </NavLink>
        {user ? (
          <NavLink
            to="/admin"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Yönetim
          </NavLink>
        ) : (
          <>
            <NavLink
              to="/login"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Giriş
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Kayıt
            </NavLink>
          </>
        )}
      </div>

      {user && (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontWeight: 600, fontSize: "13.5px" }}>{user.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-sm-delete"
            style={{ cursor: "pointer" }}
          >
            Çıkış
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navigation;
