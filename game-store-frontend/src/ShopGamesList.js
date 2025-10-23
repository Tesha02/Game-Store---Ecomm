import { useEffect, useState, useContext } from "react";
import api from "./api/api";
import { AuthContext } from "./AuthContext";
import { CartContext } from "./CartContext";
import Modal from "./Modal";

function ShopGamesList() {
  const [games, setGames] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const gamesPerPage = 12; // 4 po redu × 3 reda
  const { role } = useContext(AuthContext) || {};
  const { addToCart } = useContext(CartContext) || { addToCart: () => {} };

  useEffect(() => {
    api
      .get("/Game")
      .then((res) => setGames(res.data))
      .catch(() => {
        setModalTitle("Greška");
        setModalMsg("❌ Greška pri učitavanju igara!");
        setModalOpen(true);
      });
  }, []);

  useEffect(() => {
    setModalOpen(false);
  }, [role]);

  // Paginacija
  const indexOfLastGame = currentPage * gamesPerPage;
  const indexOfFirstGame = indexOfLastGame - gamesPerPage;
  const currentGames = games.slice(indexOfFirstGame, indexOfLastGame);
  const totalPages = Math.ceil(games.length / gamesPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleBuy = (game) => {
    try {
      const storedRole = (localStorage.getItem("role") || "").trim().toLowerCase();
      const currentRole = (role || storedRole || "").trim().toLowerCase();

      const allowedRoles = ["customer", "admin"];
      if (!allowedRoles.includes(currentRole)) {
        setModalTitle("⚠️ Morate biti prijavljeni");
        setModalMsg("Da biste kupili igru, prijavite se ili registrujte.");
        setModalOpen(true);
        return;
      }

      addToCart(game);
      setModalTitle("Uspeh!");
      setModalMsg(`🛒 Igra "${game.title}" uspešno dodata u korpu!`);
      setModalOpen(true);
    } catch {
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri dodavanju igre u korpu!");
      setModalOpen(true);
    }
  };

  return (
    <div>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🎮 Dostupne igre</h2>
      <div style={gameGrid}>
        {currentGames.map((g) => (
          <div key={g.id} style={card}>
            <h3>{g.title}</h3>
            <p><b>Žanr:</b> {g.genreName}</p>
            <p><b>Izdavač:</b> {g.publisherName}</p>
            <p><b>Cena:</b> ${Number(g.price).toFixed(2)}</p>
            <button style={buyButton} onClick={() => handleBuy(g)}>
              🛒 Kupi
            </button>
          </div>
        ))}
      </div>

      {/* 🔄 Navigacija između stranica */}
      {games.length > gamesPerPage && (
        <div style={{ textAlign: "center", margin: "20px" }}>
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            style={pageButton}
          >
            ⬅️ Prethodna
          </button>
          <span style={{ margin: "0 15px" }}>
            Stranica {currentPage} od {totalPages}
          </span>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            style={pageButton}
          >
            Sledeća ➡️
          </button>
        </div>
      )}

      {/* Modal za obaveštenja */}
      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)}>
        {modalMsg}
      </Modal>
    </div>
  );
}

// 🎨 Stilovi
const gameGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "20px",
  padding: "20px",
  justifyItems: "center",
};

const card = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "15px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  textAlign: "center",
  backgroundColor: "#fff",
  width: "100%",
  maxWidth: "250px",
};

const buyButton = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "0.2s",
};

const pageButton = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
  margin: "0 5px",
  transition: "0.2s",
};

export default ShopGamesList;
