import "dotenv/config";
import './config/connection.js'
import express from "express";
import userRoutes from "./routes/userRoutes.js"
import projectRoutes from  "./routes/projectRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});