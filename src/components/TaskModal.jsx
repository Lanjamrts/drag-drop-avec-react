import { useState, useEffect } from "react"
import { LABELS } from "../data/initialData"

function TaskModal({ onClose, onSave, task }) {
  const [title, setTitle] = useState(task?.title || "")
  const [label, setLabel] = useState(task?.label || LABELS[0])

  useEffect(() => {
    // Ferme avec Escape
    const handleKey = (e) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [onClose])

  function handleSave() {
    if (!title.trim()) return
    onSave({ title: title.trim(), label })
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">
          {task ? "✏️ Modifier la tâche" : "➕ Nouvelle tâche"}
        </h3>

        <label className="modal-label">Titre</label>
        <input
          className="modal-input"
          type="text"
          placeholder="Ex: Préparer la réunion..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          autoFocus
        />

        <label className="modal-label">Catégorie</label>
        <select
          className="modal-select"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        >
          {LABELS.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>
            Annuler
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            {task ? "Enregistrer" : "Ajouter"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskModal