import React from "react";
import "./Modal.css"

function Modal({ open, title, children, onClose, actions }) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
  <div className="modal-window" onClick={e => e.stopPropagation()}>
    {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
    <div style={{ margin: "18px 0" }}>{children}</div>
    <div className="modal-actions">
      {actions ? actions : (
        <button className="modal-close-btn" onClick={onClose}>Zatvori</button>
      )}
    </div>
  </div>
</div>
  );
}

// Stilovi
const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.45)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const modal = {
  background: "#fff",
  borderRadius: "12px",
  minWidth: "320px",
  maxWidth: "95vw",
  padding: "30px 22px 18px",
  boxShadow: "0 4px 24px rgba(0,0,0,0.14)",
  textAlign: "center",
};

const closeBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  padding: "7px 16px",
  cursor: "pointer",
  fontWeight: "500",
};

export default Modal;