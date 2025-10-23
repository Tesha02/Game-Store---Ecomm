import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api/api";
import { AuthContext } from "./AuthContext";
import { jwtDecode } from "jwt-decode";
import Modal from "./Modal"; // 👈 importuj reusable modal

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // 👇 State za modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/Auth/login", { username, password });
      const token = res.data.token;

      // Dekodujemo JWT token da izvučemo username i role
      const decoded = jwtDecode(token);

      // Čuvamo sve u localStorage i AuthContext
      login(token, decoded.username, decoded.role);

      // Umesto alert
      setModalTitle("Uspeh!");
      setModalMsg("✅ Uspesno ste se prijavili!");
      setModalOpen(true);
      setLoginSuccess(decoded.role); // pamti ulogu radi preusmerenja
    } catch (err) {
      console.error("Login greška:", err);
      setModalTitle("Greška");
      setModalMsg("❌ Pogrešno korisničko ime ili lozinka!");
      setModalOpen(true);
      setLoginSuccess(false);
    }
  };

  // Preusmeri korisnika kad zatvori modal posle uspeha
  const handleModalClose = () => {
    setModalOpen(false);
    if (loginSuccess === "Admin") {
      navigate("/games");
    } else if (loginSuccess === "Customer") {
      navigate("/shop");
    }
    // Ako je greška ili unregistered, ostaje na login
  };

  return (
    <div style={container}>
      <h2>🔑 Prijava</h2>
      <form onSubmit={handleLogin} style={form}>
        <input
          type="text"
          placeholder="Korisničko ime"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={input}
        />
        <input
          type="password"
          placeholder="Lozinka"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={input}
        />
        <button type="submit" style={button}>Prijavi se</button>
      </form>
      {/* Modal */}
      <Modal open={modalOpen} title={modalTitle} onClose={handleModalClose}>
        {modalMsg}
      </Modal>
    </div>
  );
}

const container = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "60vh",
};

const form = {
  display: "flex",
  flexDirection: "column",
  width: "250px",
  gap: "15px",
};

const input = {
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const button = {
  padding: "8px",
  borderRadius: "6px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  cursor: "pointer",
};

export default Login;