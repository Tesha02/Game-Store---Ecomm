import { useState, useEffect } from "react";
import api from "./api/api";
import Modal from "./Modal"; 
import "./AddGameForm.css";

function AddGameForm({ onGameAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [genreId, setGenreId] = useState("");
  const [publisherId, setPublisherId] = useState("");

  const [genres, setGenres] = useState([]);
  const [publishers, setPublishers] = useState([]);

  // 🟩 Modal za obaveštenja
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");

  // 🟩 Učitaj žanrove i izdavače kad se forma otvori
  useEffect(() => {
    api.get("/Genre").then(res => setGenres(res.data));
    api.get("/Publisher").then(res => setPublishers(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newGame = {
      title,
      description,
      price: parseFloat(price),
      releaseDate,
      genreId: parseInt(genreId),
      publisherId: parseInt(publisherId)
    };

    try {
      await api.post("/Game", newGame);
      setModalTitle("Uspeh!");
      setModalMsg("✅ Igra uspešno dodata!");
      setModalOpen(true);

      setTitle("");
      setDescription("");
      setPrice("");
      setReleaseDate("");
      setGenreId("");
      setPublisherId("");

      if (onGameAdded) onGameAdded();
    } catch (error) {
      console.error("❌ Greška pri dodavanju igre:", error);
      setModalTitle("Greška");
      setModalMsg("Greška pri dodavanju igre. Proveri konzolu.");
      setModalOpen(true);
    }
  };

  return (
    <div className="addgame-form-container">
      <form className="addgame-form-form" onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <h2 className="addgame-form-title">➕ Dodaj novu igru</h2>

        <div>
          <label>Naslov: </label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div>
          <label>Opis: </label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <div>
          <label>Cena: </label>
          <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>

        <div>
          <label>Datum izlaska: </label>
          <input type="date" value={releaseDate} onChange={(e) => setReleaseDate(e.target.value)} required />
        </div>

        <div>
          <label>Žanr: </label>
          <select value={genreId} onChange={(e) => setGenreId(e.target.value)} required>
            <option value="">-- Izaberi žanr --</option>
            {genres.map(g => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Izdavač: </label>
          <select value={publisherId} onChange={(e) => setPublisherId(e.target.value)} required>
            <option value="">-- Izaberi izdavača --</option>
            {publishers.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>Sačuvaj igru</button>
      </form>
      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)}>
        {modalMsg}
      </Modal>
    </div>
  );
}

export default AddGameForm;