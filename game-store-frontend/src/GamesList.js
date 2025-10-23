import { useEffect, useState } from "react";
import api from "./api/api";
import Modal from "./Modal";
import './GamesList.css';


function GamesList({ refresh }) {
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("title");
  const [games, setGames] = useState([]);
  const [editingGame, setEditingGame] = useState(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    releaseDate: "",
    genreId: "",
    publisherId: ""
  });

  const [genres, setGenres] = useState([]);
  const [publishers, setPublishers] = useState([]);

  // 🟩 Modal za obaveštenja i potvrdu
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalActions, setModalActions] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const loadGames = () => {
    api.get("/Game")
      .then(res => setGames(res.data))
      .catch(err => {
        setModalTitle("Greška");
        setModalMsg("❌ Greška pri učitavanju igara.");
        setModalOpen(true);
        setModalActions(null);
      });
  };

  const loadDropdowns = () => {
    api.get("/Genre").then(res => setGenres(res.data));
    api.get("/Publisher").then(res => setPublishers(res.data));
  };

  useEffect(() => {
    loadGames();
    loadDropdowns();
  }, [refresh]);

  const handleDelete = (id) => {
  setModalTitle("Potvrda");
  setModalMsg("Da li sigurno želiš da obrišeš ovu igru?");
  setModalActions(
    <>
      <button
        
        onClick={async () => {
          try {
            await api.delete(`/Game/${id}`);
            setModalTitle("Obaveštenje");
            setModalMsg("🗑️ Igra obrisana!");
            setModalActions(null);
            loadGames();
          } catch {
            setModalTitle("Greška");
            setModalMsg("❌ Greška pri brisanju!");
            setModalActions(null);
          }
        }}
      >
        Obriši
      </button>
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => {
          setModalOpen(false);
          setModalActions(null);
        }}
      >
        Otkaži
      </button>
    </>
  );
  setModalOpen(true);
};

  const startEdit = (game) => {
    setEditingGame(game);
    setForm({
      title: game.title,
      description: game.description || "",
      price: game.price,
      releaseDate: game.releaseDate ? game.releaseDate.split("T")[0] : "",
      genreId: game.genreId,
      publisherId: game.publisherId
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updatedGame = {
        id: editingGame.id,
        title: form.title,
        description: form.description,
        price: parseFloat(form.price),
        releaseDate: form.releaseDate,
        genreId: parseInt(form.genreId) || editingGame.genreId,
        publisherId: parseInt(form.publisherId) || editingGame.publisherId
      };
      await api.put(`/Game/${editingGame.id}`, updatedGame);
      setModalTitle("Obaveštenje");
      setModalMsg("✅ Igra uspešno izmenjena!");
      setModalOpen(true);
      setModalActions(null);
      setEditingGame(null);
      loadGames();
    } catch (err) {
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri ažuriranju!");
      setModalOpen(true);
      setModalActions(null);
    }
  };

  const filteredGames = games.filter((g) =>
    g.title.toLowerCase().includes(search.toLowerCase())
  );

  const sortedGames = [...filteredGames].sort((a, b) => {
    if (sortOption === "title") return a.title.localeCompare(b.title);
    if (sortOption === "price") return a.price - b.price;
    if (sortOption === "genre") return a.genreName.localeCompare(b.genreName);
    return 0;
  });

  return (
    <div className="gameslist-container">
      <h2 className="gameslist-title">🎮 Lista igara</h2>
      {/* 🔍 SEARCH i SORT */}
      <div className="gameslist-controls" style={{ marginBottom: "15px" }}>
        <input 
          
          type="text"
          placeholder="🔍 Pretraži po nazivu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <select  value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option value="title">Sortiraj po naslovu</option>
          <option value="price">Sortiraj po ceni</option>
          <option value="genre">Sortiraj po žanru</option>
        </select>
      </div>

      <table className="gameslist-table" border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Naslov</th>
            <th>Žanr</th>
            <th>Izdavač</th>
            <th>Cena</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {sortedGames.map(g => (
            <tr key={g.id}>
              <td>{g.title}</td>
              <td>{g.genreName}</td>
              <td>{g.publisherName}</td>
              <td>${g.price.toFixed(2)}</td>
              <td className="gameslist-actions">
                <button onClick={() => startEdit(g)}>✏️ Izmeni</button>{" "}
                <button onClick={() => handleDelete(g.id)}>🗑️ Obriši</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingGame && (
        <form className="gameslist-edit-form" onSubmit={handleUpdate} style={{ marginTop: "20px" }}>
          <h3>✏️ Izmena igre: {editingGame.title}</h3>
          <div>
            <label>Naslov: </label>
            <input name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div>
            <label>Opis: </label>
            <input name="description" value={form.description} onChange={handleChange} />
          </div>
          <div>
            <label>Cena: </label>
            <input type="number" name="price" value={form.price} onChange={handleChange} required />
          </div>
          <div>
            <label>Datum izlaska: </label>
            <input type="date" name="releaseDate" value={form.releaseDate} onChange={handleChange} required />
          </div>
          <div>
            <label>Žanr: </label>
            <select
              name="genreId"
              value={form.genreId || ""}
              onChange={(e) => setForm({ ...form, genreId: e.target.value })}
              required
            >
              <option value="">-- Izaberi žanr --</option>
              {genres.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Izdavač: </label>
            <select
              name="publisherId"
              value={form.publisherId || ""}
              onChange={(e) => setForm({ ...form, publisherId: e.target.value })}
              required
            >
              <option value="">-- Izaberi izdavača --</option>
              {publishers.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <button  type="submit" style={{ marginTop: "10px" }}>💾 Sačuvaj izmene</button>
          <button  type="button" onClick={() => setEditingGame(null)} style={{ marginLeft: "10px" }}>Otkaži</button>
        </form>
      )}
      {/* Modal za sve obaveštenja i potvrde */}
      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)} actions={modalActions}>
        {modalMsg}
      </Modal>
    </div>
  );
}

export default GamesList;