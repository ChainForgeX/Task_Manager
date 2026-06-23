import { useState, useEffect } from "react";
import API from "../services/api";

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    const loadTasks = async () => {
        try {
            const response = await API.get("/tasks");
            setTasks(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addTask = async () => {
        if (!title.trim()) return;

        try {
            await API.post("/tasks", {
                title,
            });

            setTitle("");
            loadTasks();
        } catch (error) {
            console.log(error);
        }
    };

    const deleteTask = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            loadTasks();
        } catch (error) {
            console.log(error);
        }
    };

    const toggleComplete = async (task) => {
        try {
            await API.put(`/tasks/${task._id}`, {
                completed: !task.completed,
            });

            loadTasks();
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Task Manager</h1>

            <div>
                <input
                    type="text"
                    placeholder="Enter Task"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button onClick={addTask}>
                    Add Task
                </button>
            </div>

            <hr />

            {tasks.map((task) => (
                <div
                    key={task._id}
                    style={{
                        border: "1px solid gray",
                        padding: "10px",
                        marginTop: "10px",
                    }}
                >
                    <h3>{task.title}</h3>

                    <p>
                        Status:{" "}
                        {task.completed
                            ? "✅ Completed"
                            : "⏳ Pending"}
                    </p>

                    <button
                        onClick={() =>
                            toggleComplete(task)
                        }
                    >
                        {task.completed
                            ? "Undo"
                            : "Complete"}
                    </button>

                    <button
                        onClick={() =>
                            deleteTask(task._id)
                        }
                        style={{
                            marginLeft: "10px",
                        }}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;