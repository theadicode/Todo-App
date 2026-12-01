
const express = require("express");
const { createTodo, updateTodo } = require("./types");
const { todo, connectDB } = require("./db");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// Create a new todo







app.post("/todo", async function (req, res) {
    const createPayload = req.body;
    const parsePayload = createTodo.safeParse(createPayload);

    if (!parsePayload.success) {
        return res.status(411).json({
            msg: "You sent the wrong inputs",
        });
    }

    try {
        await todo.create({
            title: parsePayload.data.title,
            description: parsePayload.data.description,
            completed: false
        });

        res.json({
            msg: "Todo created"
        });
    } catch (error) {
        res.status(500).json({
            msg: "Something went wrong",
            error: error.message
        });
    }
});

// Get all todos
app.get("/todos", async function (req, res) {
    try {
        const todos = await todo.find({});

        res.json({
            todos: todos
        });
    } catch (error) {
        res.status(500).json({
            msg: "Could not fetch todos",
            error: error.message
        });
    }
});

// Mark a todo as completed
app.put("/completed", async function (req, res) {
    const updatePayload = req.body;
    const parsePayload = updateTodo.safeParse(updatePayload);

    if (!parsePayload.success) {
        return res.status(411).json({
            msg: "You sent the wrong inputs",
        });
    }

    try {
        const result = await todo.updateOne(
            {
                _id: parsePayload.data.id
            },
            {
                $set: {
                    completed: true
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                msg: "Todo not found"
            });
        }

        res.json({
            msg: "Todo marked as completed"
        });
    } catch (error) {
        res.status(500).json({
            msg: "Could not update todo",
            error: error.message
        });
    }
});


// Delete a Todo
app.delete("/todo/:id", async function (req, res) {
    try {
        const result = await todo.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({
                msg: "Todo not found"
            });
        }

        res.json({
            msg: "Todo deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            msg: "Could not delete todo",
            error: error.message
        });
    }
});

// Connect to MongoDB before starting the server
async function startServer() {
    try {
        await connectDB();

        app.listen(3000, function () {
            console.log("Server is running on port 3000");
        });
    } catch (error) {
        console.error("Server could not start:", error.message);
    }
}

startServer();
