import { useState, useEffect } from "react"
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core"
import { arrayMove } from "@dnd-kit/sortable"
import { initialData, LABEL_COLORS } from "../data/initialData"
import Column from "./Column"
import TaskModal from "./TaskModal"

// DragGhost component
function DragGhost({ task }) {
  const color = LABEL_COLORS[task?.label] || { bg: "#f1f5f9", text: "#475569" }
  return (
    <div className="task-card drag-ghost">
      <p className="task-title">{task?.title}</p>
      {task?.label && (
        <span
          className="task-label"
          style={{ backgroundColor: color.bg, color: color.text }}
        >
          {task.label}
        </span>
      )}
    </div>
  )
}

function Board() {
  // Load initial data from localStorage or use default
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("kanban-data")
      return saved ? JSON.parse(saved) : initialData
    } catch {
      return initialData
    }
  })
  
  const [activeTask, setActiveTask] = useState(null)
  const [modal, setModal] = useState(null)

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem("kanban-data", JSON.stringify(data))
  }, [data])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // Helper function to find which column contains a task
  function findColumn(taskId) {
    return Object.values(data.columns).find((col) =>
      col.taskIds.includes(taskId)
    )
  }

  // ── CRUD Operations ──────────────────────────────────────

  function handleAddTask(colId) {
    setModal({ mode: "add", colId })
  }

  function handleEditTask(task) {
    setModal({ mode: "edit", task })
  }

  function handleDeleteTask(taskId) {
    setData((prev) => {
      const col = Object.values(prev.columns).find((c) =>
        c.taskIds.includes(taskId)
      )
      if (!col) return prev
      
      const newTasks = { ...prev.tasks }
      delete newTasks[taskId]
      
      return {
        ...prev,
        tasks: newTasks,
        columns: {
          ...prev.columns,
          [col.id]: {
            ...col,
            taskIds: col.taskIds.filter((id) => id !== taskId),
          },
        },
      }
    })
  }

  function handleSaveTask({ title, label }) {
    if (modal.mode === "add") {
      const id = `task-${Date.now()}`
      setData((prev) => ({
        ...prev,
        tasks: { ...prev.tasks, [id]: { id, title, label } },
        columns: {
          ...prev.columns,
          [modal.colId]: {
            ...prev.columns[modal.colId],
            taskIds: [...prev.columns[modal.colId].taskIds, id],
          },
        },
      }))
    } else {
      // Edit mode
      setData((prev) => ({
        ...prev,
        tasks: {
          ...prev.tasks,
          [modal.task.id]: { ...modal.task, title, label },
        },
      }))
    }
    setModal(null)
  }

  // ── Drag & Drop Handlers ────────────────────────────────

  function handleDragStart({ active }) {
    setActiveTask(data.tasks[active.id])
  }

  function handleDragOver({ active, over }) {
    if (!over) return
    
    const activeCol = findColumn(active.id)
    const overCol = data.columns[over.id] || findColumn(over.id)
    
    if (!activeCol || !overCol || activeCol.id === overCol.id) return

    setData((prev) => {
      const activeIds = [...prev.columns[activeCol.id].taskIds]
      const overIds = [...prev.columns[overCol.id].taskIds]
      const activeIndex = activeIds.indexOf(active.id)
      
      activeIds.splice(activeIndex, 1)
      
      const overIndex = overIds.includes(over.id)
        ? overIds.indexOf(over.id)
        : overIds.length
      overIds.splice(overIndex, 0, active.id)
      
      return {
        ...prev,
        columns: {
          ...prev.columns,
          [activeCol.id]: { ...prev.columns[activeCol.id], taskIds: activeIds },
          [overCol.id]: { ...prev.columns[overCol.id], taskIds: overIds },
        },
      }
    })
  }

  function handleDragEnd({ active, over }) {
    setActiveTask(null)
    
    if (!over) return
    
    const activeCol = findColumn(active.id)
    const overCol = data.columns[over.id] || findColumn(over.id)
    
    if (!activeCol || !overCol || activeCol.id !== overCol.id) return
    
    const ids = [...activeCol.taskIds]
    const from = ids.indexOf(active.id)
    const to = ids.indexOf(over.id)
    
    if (from === to) return
    
    const newIds = arrayMove(ids, from, to)
    
    setData((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [activeCol.id]: { ...prev.columns[activeCol.id], taskIds: newIds },
      },
    }))
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="board">
          {data.columnOrder.map((colId) => {
            const column = data.columns[colId]
            const tasks = column.taskIds.map((id) => data.tasks[id])
            return (
              <Column
                key={colId}
                column={column}
                tasks={tasks}
                onAddTask={handleAddTask}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
              />
            )
          })}
        </div>
        <DragOverlay>
          {activeTask ? <DragGhost task={activeTask} /> : null}
        </DragOverlay>
      </DndContext>

      {modal && (
        <TaskModal
          task={modal.mode === "edit" ? modal.task : null}
          onClose={() => setModal(null)}
          onSave={handleSaveTask}
        />
      )}
    </>
  )
}

export default Board