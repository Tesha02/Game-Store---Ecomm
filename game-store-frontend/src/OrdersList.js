import { useEffect, useState } from "react";
import api from "./api/api";
import "./OrdersList.css";

const ROWS_PER_PAGE = 5;

function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null); // 👈 trenutno selektovana porudžbina
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    api.get("/Order")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Greška:", err));
  }, []);

  const totalPages = Math.ceil(orders.length / ROWS_PER_PAGE);

  const displayedOrders = orders.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE
  );

  // 📦 Prikaz detalja jedne porudžbine
  const handleShowDetails = async (id) => {
    try {
      const res = await api.get(`/Order/${id}`);
      setSelectedOrder(res.data);
      setShowModal(true);
    } catch (err) {
      console.error("Greška pri dohvatanju detalja porudžbine:", err);
      alert("❌ Greška pri učitavanju detalja!");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  return (
    <div className="orderslist-container">
      <h2 className="orderslist-title">🛒 Porudžbine</h2>

      <table className="orderslist-table">
        <thead>
          <tr>
            <th>Korisnik</th>
            <th>Ukupna cena</th>
            <th>Datum</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {displayedOrders.map((o) => (
            <tr key={o.id}>
              <td>{o.username}</td>
              <td>${o.totalPrice?.toFixed(2)}</td>
              <td>{o.orderDate?.split("T")[0]}</td>
              <td>
                <button
                  onClick={() => handleShowDetails(o.id)}
                  style={{
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                >
                  🔍 Detalji
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {orders.length === 0 && (
        <p className="orderslist-empty">⚠️ Nema porudžbina.</p>
      )}

      {/* 📄 Paginacija */}
      {totalPages > 1 && (
        <div className="orderslist-pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              className={page === i + 1 ? "selected" : ""}
              key={i + 1}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* 🪟 Modal sa detaljima */}
      {showModal && selectedOrder && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              maxWidth: "500px",
              margin: "auto",
            }}
          >
            <h3>🧾 Detalji porudžbine #{selectedOrder.id}</h3>
            <p>
              <b>Korisnik:</b> {selectedOrder.username}
            </p>
            <p>
              <b>Datum:</b> {selectedOrder.orderDate.split("T")[0]}
            </p>
            <p>
              <b>Ukupna cena:</b> ${selectedOrder.totalPrice.toFixed(2)}
            </p>

            <h4>🎮 Kupljene igre:</h4>
            {selectedOrder.items.length > 0 ? (
              <ul>
                {selectedOrder.items.map((item, idx) => (
                  <li key={idx}>
                    {item.gameTitle} — {item.quantity} × ${item.price.toFixed(2)}
                  </li>
                ))}
              </ul>
            ) : (
              <p>(Nema stavki u ovoj porudžbini)</p>
            )}

            <button
              onClick={closeModal}
              style={{
                marginTop: "15px",
                backgroundColor: "#ef4444",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Zatvori
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrdersList;
