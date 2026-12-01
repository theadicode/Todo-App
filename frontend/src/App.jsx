

import { useState, useEffect } from 'react'
import './App.css'
import { CreateTodo } from './components/CreateTodo'
import { Todos } from './components/Todos'

function App() {
  const [todos, setTodos] = useState([]);

  function fetchTodos() {
    fetch("https://todo-app-ebfg.onrender.com/todos")
      .then(async function(res) {
        const json = await res.json();
        setTodos(json.todos || []);
      })
      .catch(function(error) {
        console.error("Could not fetch todos:", error);
      });
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  const completedTodos = todos.filter(todo => todo.completed).length;
  const totalTodos = todos.length;
  const progress = totalTodos === 0
    ? 0
    : Math.round((completedTodos / totalTodos) * 100);

  return (
    <div className="app-container">
      <div className="dashboard">

        <header className="hero">
          <p className="eyebrow">YOUR LITTLE PRODUCTIVITY CORNER ✨</p>
          <h1>Make today count.</h1>
          <p className="hero-subtitle">
            Small steps, big dreams. Let's get things done.
          </p>
        </header>

        <section className="progress-card">
          <div className="progress-info">
            <div>
              <p className="section-label">YOUR PROGRESS</p>
              <h2>{completedTodos} of {totalTodos} tasks completed</h2>
            </div>
            <span className="progress-percentage">{progress}%</span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </section>

        <CreateTodo onTodoCreated={fetchTodos} />

        <section className="tasks-section">
          <div className="tasks-heading">
            <div>
              <p className="section-label">YOUR SPACE</p>
              <h2>Today's tasks</h2>
            </div>
            <span className="task-count">
              {totalTodos} {totalTodos === 1 ? "task" : "tasks"}
            </span>
          </div>

          <Todos
            todos={todos}
            onTodoUpdated={fetchTodos}
          />
        </section>

        <footer className="footer">
          Made with love 💜
        </footer>

      </div>
    </div>
  )
}

export default App

