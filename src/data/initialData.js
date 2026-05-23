export const initialData = {
  tasks: {
    "task-1": { id: "task-1", title: "Créer le projet", label: "Tech" },
    "task-2": { id: "task-2", title: "Faire du sport", label: "Fitness" },
    "task-3": { id: "task-3", title: "Lire le contrat", label: "Droit" },
  },
  columns: {
    "col-todo": {
      id: "col-todo",
      title: "À faire",
      taskIds: ["task-1", "task-2"],
    },
    "col-inprogress": {
      id: "col-inprogress",
      title: "En cours",
      taskIds: ["task-3"],
    },
    "col-done": {
      id: "col-done",
      title: "Terminé",
      taskIds: [],
    },
  },
  columnOrder: ["col-todo", "col-inprogress", "col-done"],
}

export const LABELS = ["Tech", "Fitness", "Droit", "Perso", "Urgent"]

export const LABEL_COLORS = {
  Tech:    { bg: "#dbeafe", text: "#1d4ed8" },
  Fitness: { bg: "#dcfce7", text: "#15803d" },
  Droit:   { bg: "#fef9c3", text: "#a16207" },
  Perso:   { bg: "#f3e8ff", text: "#7e22ce" },
  Urgent:  { bg: "#fee2e2", text: "#b91c1c" },
}