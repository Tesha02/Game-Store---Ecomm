import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar";
import GamesList from "./GamesList";
import AddGameForm from "./AddGameForm";
import GenresList from "./GenresList";
import PublishersList from "./PublishersList";
import OrdersList from "./OrdersList";
import Login from "./Login";
import ShopGamesList from "./ShopGamesList";
import Cart from "./Cart";

// 🔑 Dodaj ovo
import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./CartContext";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <div style={{ padding: "20px" }}>
            <Routes>
              {/* 🏠 Default ruta vodi na /shop */}
              <Route path="/" element={<Navigate to="/shop" />} />

              {/* 🔧 Admin stranice */}
              <Route path="/games" element={<><AddGameForm /><GamesList /></>} />
              <Route path="/genres" element={<GenresList />} />
              <Route path="/publishers" element={<PublishersList />} />
              <Route path="/orders" element={<OrdersList />} />

              {/* 👤 Autentifikacija */}
              <Route path="/login" element={<Login />} />

              {/* 🛍️ Shop i korpa */}
              <Route path="/shop" element={<ShopGamesList />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
