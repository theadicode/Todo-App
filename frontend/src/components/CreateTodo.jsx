


import { useState } from "react";

export function CreateTodo(props) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");

    async function addTodo(e) {
        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            setMessage("Please fill in both fields ✨");
            return;
        }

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
            setMessage(json.msg || "Could not add Todo");
            return;
        }

        setMessage("Your task has been added! 💜");
        props.onTodoCreated();

        setTitle("");
        setDescription("");
    }

    return (
        <section className="create-card">
            <div className="create-heading">
                <div>
                    <p className="section-label">A FRESH START</p>
                    <h2>Add something new</h2>
                </div>
                <span className="sparkle">✦</span>
            </div>

            <form onSubmit={addTodo}>
                <div className="form-group">
                    <label htmlFor="title">Task name</label>
                    <input
                        id="title"
                        type="text"
                        placeholder="What needs to get done?"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">A little description</label>
                    <textarea
                        id="description"
                        placeholder="Add some details..."
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        rows="3"
                    />
                </div>

                <button className="add-button" type="submit">
                    <span>＋</span> Add my task
                </button>

                {message && (
                    <p className="form-message">{message}</p>
                )}
            </form>
        </section>
    );
}
