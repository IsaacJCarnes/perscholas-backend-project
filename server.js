import "dotenv/config";
import './config/connection.js'
import express from "express";
import userRoutes from "./routes/userRoutes.js"

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});