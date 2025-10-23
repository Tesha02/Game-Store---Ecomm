import { useEffect, useState } from "react";
import api from "./api/api";
import Modal from "./Modal"; 
import "./GenresList.css"

function GenresList() {
  const [genres, setGenres] = useState([]);
  const [newGenre, setNewGenre] = useState("");
  const [editingGenre, setEditingGenre] = useState(null);
  const [editName, setEditName] = useState("");

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalActions, setModalActions] = useState(null);

  const loadGenres = () => {
    api.get("/Genre")
      .then(res => setGenres(res.data))
      .catch(err => {
        setModalTitle("Greška");
        setModalMsg("❌ Greška pri učitavanju žanrova.");
        setModalOpen(true);
        setModalActions(null);
      });
  };

  useEffect(() => {
    loadGenres();
  }, []);

  // ➕ Dodavanje novog žanra
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newGenre.trim()) {
      setModalTitle("Greška");
      setModalMsg("Unesi naziv žanra!");
      setModalOpen(true);
      setModalActions(null);
      return;
    }

    try {
      await api.post("/Genre", { name: newGenre });
      setModalTitle("Uspeh!");
      setModalMsg("✅ Žanr dodat!");
      setModalOpen(true);
      setModalActions(null);
      setNewGenre("");
      loadGenres();
    } catch (err) {
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri dodavanju žanra.");
      setModalOpen(true);
      setModalActions(null);
    }
  };

  // ✏️ Početak izmene
  const startEdit = (genre) => {
    setEditingGenre(genre);
    setEditName(genre.name);
  };

  // 💾 Čuvanje izmene
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/Genre/${editingGenre.id}`, { id: editingGenre.id, name: editName });
      setModalTitle("Uspeh!");
      setModalMsg("✅ Žanr izmenjen!");
      setModalOpen(true);
      setModalActions(null);
      setEditingGenre(null);
      loadGenres();
    } catch (err) {
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri izmeni žanra.");
      setModalOpen(true);
      setModalActions(null);
    }
  };

  // 🗑️ Brisanje
  const handleDelete = (id) => {
    setModalTitle("Potvrda");
    setModalMsg("Da li sigurno želiš da obrišeš ovaj žanr?");
    setModalActions(
      <>
        <button
          style={{ background: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", padding: "7px 16px", cursor: "pointer" }}
          onClick={async () => {
            try {
              await api.delete(`/Genre/${id}`);
              setModalTitle("Obaveštenje");
              setModalMsg("🗑️ Žanr obrisan!");
              setModalActions(null);
              loadGenres();
            } catch {
              setModalTitle("Greška");
              setModalMsg("❌ Greška pri brisanju žanra.");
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

  return (
    <div className="genres-container">
      <h2>🎭 Lista žanrova</h2>

      {/* Forma za dodavanje */}
      <form className="genre-form" onSubmit={handleAdd} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Unesi naziv novog žanra..."
          value={newGenre}
          onChange={(e) => setNewGenre(e.target.value)}
        />
        <button type="submit" style={{ marginLeft: "10px" }}>➕ Dodaj</button>
      </form>

      {/* Tabela */}
      <table className="genre-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Naziv</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {genres.map(g => (
            <tr key={g.id}>
              <td>{g.id}</td>
              <td>
                {editingGenre?.id === g.id ? (
                  <input
                    className="genre-edit-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                ) : (
                  g.name
                )}
              </td>
              <td>
                {editingGenre?.id === g.id ? (
                  <>
                    <button onClick={handleUpdate}>💾 Sačuvaj</button>{" "}
                    <button onClick={() => setEditingGenre(null)}>❌ Otkaži</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(g)}>✏️ Izmeni</button>{" "}
                    <button onClick={() => handleDelete(g.id)}>🗑️ Obriši</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {genres.length === 0 && <p className="no-genres">⚠️ Nema žanrova.</p>}
      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)} actions={modalActions}>
        {modalMsg}
      </Modal>
    </div>
  );
}

export default GenresList;