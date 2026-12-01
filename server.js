
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/api", (req, res) => {
  res.json({
    name: "Royaye Bartar AI",
    message: "Welcome to Dream Interpretation AI"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
