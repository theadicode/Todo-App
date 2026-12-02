
export function Todos({ todos = [], onTodoUpdated }) {

    async function markCompleted(id) {
        const res = await fetch("https://todo-app-ebfg.onrender.com/completed", {
            method: "PUT",
            body: JSON.stringify({ id: id }),
            headers: {
                "Content-type": "application/json"
            }
        });

        const json = await res.json();

        if (!res.ok) {
            alert(json.msg || "Could not update Todo");
            return;
        }

        onTodoUpdated();
    }

    async function deleteTodo(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        const res = await fetch(`https://todo-app-ebfg.onrender.com/todo/${id}`, {
            method: "DELETE"
        });

        const json = await res.json();

        if (!res.ok) {
            alert(json.msg || "Could not delete Todo");
            return;
        }

        onTodoUpdated();
    }

    if (todos.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">☁️</div>
                <h3>Your space is still empty</h3>
                <p>Add your first task above and make today count!</p>
            </div>
        );
    }

    return (
        <div className="todos-grid">
            {todos.map(function(todo) {
                return (
                    <div
                        className={`todo-card ${todo.completed ? "completed-card" : ""}`}
                        key={todo._id}
                    >
                        <div className="todo-card-top">
                            <span className={`status-badge ${todo.completed ? "done" : "pending"}`}>
                                {todo.completed ? "✓ Completed" : "○ In progress"}
                            </span>
                            <span className="todo-sparkle">✦</span>
                        </div>

                        <h3>{todo.title}</h3>

                        <p className="todo-description">
                            {todo.description}
                        </p>

                        <button
                            className={`complete-button ${todo.completed ? "completed-button" : ""}`}
                            disabled={todo.completed}
                            onClick={() => markCompleted(todo._id)}
                        >
                            {todo.completed
                                ? "All done! ✓"
                                : "Mark as completed →"}
                        </button>

                        <button
                            className="delete-button"
                            onClick={() => deleteTodo(todo._id)}
                        >
                            Delete task 
                        </button>
                    </div>
                );
            })}
        </div>
    );
}

