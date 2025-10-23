import { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { AuthContext } from "./AuthContext";
import api from "./api/api";
import Modal from "./Modal";
import "./Cart.css"

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const { username } = useContext(AuthContext);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setModalTitle("⚠️ Niste prijavljeni");
      setModalMsg("Morate biti prijavljeni da biste završili kupovinu.");
      setModalOpen(true);
      return;
    }

    const orderDto = {
      userId: parseInt(userId),
      items: cart.map((c) => ({
        gameId: c.id,
        quantity: c.quantity,
        price: c.price,
      })),
    };

    try {
      await api.post("/Order", orderDto);
      setModalTitle("Super!");
      setModalMsg("✅ Kupovina uspešna!");
      setModalOpen(true);
      clearCart();
    } catch (err) {
      console.error(err);
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri kupovini!");
      setModalOpen(true);
    }
  };

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Korpa</h2>
      {cart.length === 0 ? (
        <p className="cart-empty">Korpa je prazna.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id}>
                {item.title} x{item.quantity} - ${item.price.toFixed(2)}
                <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>❌ Ukloni</button>
              </li>
            ))}
          </ul>
          <h3 className="cart-total">Ukupno: ${total.toFixed(2)}</h3>
          <button className="cart-checkout-btn" onClick={handleCheckout}>💳 Kupi sada</button>
        </>
      )}
      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)}>
        {modalMsg}
      </Modal>
    </div>
  );
}

export default Cart;