import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { LABEL_COLORS } from "../data/initialData"

function TaskCard({ task, onEdit, onDelete }) {
  const color = LABEL_COLORS[task.label] || { bg: "#f1f5f9", text: "#475569" }

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  return (
    <div className="task-card" ref={setNodeRef} style={style}>
      {/* Zone drag séparée */}
      <div className="task-drag-handle" {...attributes} {...listeners}>
        <span className="drag-icon">⠿</span>
        <p className="task-title">{task.title}</p>
      </div>

      <div className="task-footer">
        {task.label && (
          <span
            className="task-label"
            style={{ backgroundColor: color.bg, color: color.text }}
          >
            {task.label}
          </span>
        )}
        <div className="task-actions">
          <button
            className="task-btn"
            onClick={() => onEdit(task)}
            title="Modifier"
          >
            ✏️
          </button>
          <button
            className="task-btn task-btn-delete"
            onClick={() => onDelete(task.id)}
            title="Supprimer"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskCard