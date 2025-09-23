const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000; // You can change this if needed

// Serve static files (HTML, CSS, JS) from current folder
app.use(express.static(path.join(__dirname)));

// Route for homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
