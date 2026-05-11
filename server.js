const express = require("express");

const app = express();

// Serve static files
app.use(express.static("public"));

// Port
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});