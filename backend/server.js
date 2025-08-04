// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors()); // Enable CORS for frontend

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Intern Dashboard Backend!");
});

// Dummy intern list
app.get("/api/interns", (req, res) => {
  res.json([
    { name: "Alice", email: "alice@example.com" },
    { name: "Bob", email: "bob@example.com" },
    { name: "Charlie", email: "charlie@example.com" }
  ]);
});

app.listen(PORT, () => {
  console.log(`Backend server is running at http://localhost:${PORT}`);
});
