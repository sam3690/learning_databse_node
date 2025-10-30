import express from "express";
import dotenv from "dotenv";
import { testConnection } from "./config/database.js";
import routes from "./routes/api.js";

dotenv.config();
    
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// API routes
app.use("/api", routes);

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  await testConnection();
});
