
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
        setTodos(json.todos);
      });
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div>
      <CreateTodo onTodoCreated={fetchTodos} />
      <Todos todos={todos}
      onTodoUpdated={fetchTodos} />
    </div>
  )
}

export default App
