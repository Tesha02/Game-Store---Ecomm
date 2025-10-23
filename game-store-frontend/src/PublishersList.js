import { useEffect, useState } from "react";
import api from "./api/api";
import Modal from "./Modal";
import "./PublishersList.css"

function PublishersList() {
  const [publishers, setPublishers] = useState([]);
  const [newPublisher, setNewPublisher] = useState({ name: "", country: "" });
  const [editingPublisher, setEditingPublisher] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", country: "" });

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [modalActions, setModalActions] = useState(null);

  const loadPublishers = () => {
    api.get("/Publisher")
      .then(res => setPublishers(res.data))
      .catch(err => {
        setModalTitle("Greška");
        setModalMsg("❌ Greška pri učitavanju izdavača.");
        setModalOpen(true);
        setModalActions(null);
      });
  };

  useEffect(() => {
    loadPublishers();
  }, []);

  // ➕ Dodavanje
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newPublisher.name.trim() || !newPublisher.country.trim()) {
      setModalTitle("Greška");
      setModalMsg("Popuni oba polja!");
      setModalOpen(true);
      setModalActions(null);
      return;
    }

    try {
      await api.post("/Publisher", newPublisher);
      setModalTitle("Uspeh!");
      setModalMsg("✅ Izdavač dodat!");
      setModalOpen(true);
      setModalActions(null);
      setNewPublisher({ name: "", country: "" });
      loadPublishers();
    } catch (err) {
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri dodavanju izdavača.");
      setModalOpen(true);
      setModalActions(null);
    }
  };

  // ✏️ Izmena
  const startEdit = (publisher) => {
    setEditingPublisher(publisher);
    setEditForm({ name: publisher.name, country: publisher.country });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/Publisher/${editingPublisher.id}`, {
        id: editingPublisher.id,
        name: editForm.name,
        country: editForm.country,
      });
      setModalTitle("Uspeh!");
      setModalMsg("✅ Izdavač izmenjen!");
      setModalOpen(true);
      setModalActions(null);
      setEditingPublisher(null);
      loadPublishers();
    } catch (err) {
      setModalTitle("Greška");
      setModalMsg("❌ Greška pri izmeni izdavača.");
      setModalOpen(true);
      setModalActions(null);
    }
  };

  // 🗑️ Brisanje
  const handleDelete = (id) => {
    setModalTitle("Potvrda");
    setModalMsg("Da li sigurno želiš da obrišeš ovog izdavača?");
    setModalActions(
      <>
        <button
          style={{ background: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", padding: "7px 16px", cursor: "pointer" }}
          onClick={async () => {
            try {
              await api.delete(`/Publisher/${id}`);
              setModalTitle("Obaveštenje");
              setModalMsg("🗑️ Izdavač obrisan!");
              setModalActions(null);
              loadPublishers();
            } catch {
              setModalTitle("Greška");
              setModalMsg("❌ Greška pri brisanju izdavača.");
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
    <div className="publisherslist-container">
      <h2 className="publisherslist-title">🏢 Lista izdavača</h2>

      {/* Forma za dodavanje */}
      <form className="publisherslist-form" onSubmit={handleAdd} style={{ marginBottom: "20px" }}>
        <input className="publisherslist-actions"
          type="text"
          placeholder="Naziv izdavača"
          value={newPublisher.name}
          onChange={(e) => setNewPublisher({ ...newPublisher, name: e.target.value })}
        />
        <input className="publisherslist-actions"
          type="text"
          placeholder="Država"
          value={newPublisher.country}
          onChange={(e) => setNewPublisher({ ...newPublisher, country: e.target.value })}
          style={{ marginLeft: "10px" }}
        />
        <button type="submit" style={{ marginLeft: "10px" }}>➕ Dodaj</button>
      </form>

      {/* Tabela */}
      <table className="publisherslist-table" border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Naziv</th>
            <th>Država</th>
            <th>Akcije</th>
          </tr>
        </thead>
        <tbody>
          {publishers.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td className="publisherslist-actions">
                {editingPublisher?.id === p.id ? (
                  <input
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                ) : (
                  p.name
                )}
              </td>
              <td className="publisherslist-actions">
                {editingPublisher?.id === p.id ? (
                  <input
                    value={editForm.country}
                    onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}
                  />
                ) : (
                  p.country
                )}
              </td>
              <td className="publisherslist-actions">
                {editingPublisher?.id === p.id ? (
                  <>
                    <button onClick={handleUpdate}>💾 Sačuvaj</button>{" "}
                    <button onClick={() => setEditingPublisher(null)}>❌ Otkaži</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(p)}>✏️ Izmeni</button>{" "}
                    <button onClick={() => handleDelete(p.id)}>🗑️ Obriši</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {publishers.length === 0 && <p>⚠️ Nema izdavača.</p>}
      <Modal open={modalOpen} title={modalTitle} onClose={() => setModalOpen(false)} actions={modalActions}>
        {modalMsg}
      </Modal>
    </div>
  );
}

export default PublishersList;