const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const express = require("express");
const cors = require("cors");

const app = express();
const taskRoutes = require("./routes/taskRoutes");

app.use(cors());
app.use(express.json());
app.use(
    "/api/tasks",
    taskRoutes
);

app.get("/", (req, res)=>{
    res.send("Task Manager API Running");
});

const PORT = 3001;

app.listen(PORT, ()=>{
    console.log(`Server Running on Port ${PORT}`);
});