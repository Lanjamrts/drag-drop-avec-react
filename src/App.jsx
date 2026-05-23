import { useState, useEffect } from "react"
import Board from "./components/Board"

function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("kanban-theme") === "dark"
  })

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light")
    localStorage.setItem("kanban-theme", dark ? "dark" : "light")
  }, [dark])

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">📋 Kanban</h1>
        <button
          className="theme-toggle"
          onClick={() => setDark((d) => !d)}
          title="Changer le thème"
        >
          {dark ? "☀️ Clair" : "🌙 Sombre"}
        </button>
      </header>
      <main>
        <Board />
      </main>
    </div>
  )
}

export default App