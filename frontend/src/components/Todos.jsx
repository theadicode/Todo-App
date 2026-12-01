
 
export function Todos({ todos = [], onTodoUpdated }) {

    async function markCompleted(id) {
        const res = await fetch("https://todo-app-ebfg.onrender.com/completed", {
            method: "PUT",
            body: JSON.stringify({
                id: id
            }),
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

    return (
        <div>
            {todos.map(function(todo) {
                return (
                    <div key={todo._id}>
                        <h1>{todo.title}</h1>
                        <h2>{todo.description}</h2>

                        <button
                            disabled={todo.completed}
                            onClick={() => markCompleted(todo._id)}
                        >
                            {todo.completed
                                ? "Completed"
                                : "Mark as Completed"}
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
