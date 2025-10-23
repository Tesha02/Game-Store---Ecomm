import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./AuthContext";

function Navbar() {
  const { username, role, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 30px",
        backgroundColor: "#111827",
        color: "white",
        marginBottom: "20px",
      }}
    >
      <h2 style={{ color: "#60a5fa", margin: 0 }}>🎮 Game Store</h2>

      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>
        {/* 👥 Customer vidi Shop */}
        {role !== "Admin" && <Link to="/shop" style={linkStyle}>Shop</Link>}

        {/* 🛒 Korpa (vidljiva svima osim Adminu) */}
        {role === "Customer" && (
          <Link to="/cart" style={linkStyle}>🛒 Korpa</Link>
        )}

        {/* 👑 Admin vidi dodatne stranice */}
        {role === "Admin" && (
          <>
            <Link to="/games" style={linkStyle}>Igre</Link>
            <Link to="/genres" style={linkStyle}>Žanrovi</Link>
            <Link to="/publishers" style={linkStyle}>Izdavači</Link>
            <Link to="/orders" style={linkStyle}>Porudžbine</Link>
          </>
        )}

        {/* 🚪 Ako korisnik nije prijavljen */}
        {role === "Unregistered" && (
          <Link to="/login" style={linkStyle}>🔑 Prijava</Link>
        )}

        {/* 👤 Ako je korisnik prijavljen */}
        {role !== "Unregistered" && (
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ color: "#9ca3af", fontSize: "0.95rem" }}>
              👤 {username || "Korisnik"} ({role})
            </span>
            <button
              onClick={handleLogout}
              style={{
                background: "#ef4444",
                border: "none",
                color: "white",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              🚪 Odjava
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
};

export default Navbar;
