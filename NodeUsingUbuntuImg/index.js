const { json } = require("body-parser");
const express = require("express");
const app = express();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
  res.send("Hello from Ubuntu based Node.js server!");
  return json("Get request received");
});
