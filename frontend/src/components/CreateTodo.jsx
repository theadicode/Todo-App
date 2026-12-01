





import { useState } from "react";

export function CreateTodo(props) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    async function addTodo() {
        const res = await fetch("https://todo-app-ebfg.onrender.com/todo", {
            method: "POST",
            body: JSON.stringify({
                title: title,
                description: description
            }),
            headers: {
                "Content-type": "application/json"
            }
        });

        const json = await res.json();

        if (!res.ok) {
            alert(json.msg || "Could not add Todo");
            return;
        }

        alert("Todo added!");

        props.onTodoCreated();

        setTitle("");
        setDescription("");
    }

    return (
        <div>
            <input
                id="title"
                style={{ padding: 10, margin: 10 }}
                type="text"
                placeholder="title"
                value={title}
                onChange={function(e) {
                    setTitle(e.target.value);
                }}
            />

            <br />

            <input
                id="des"
                style={{ padding: 10, margin: 10 }}
                type="text"
                placeholder="description"
                value={description}
                onChange={function(e) {
                    setDescription(e.target.value);
                }}
            />

            <br />

            <button
                style={{ padding: 10, margin: 10 }}
                onClick={addTodo}
            >
                Add a todo
            </button>
        </div>
    );
}
