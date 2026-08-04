const express = require("express");
const cores = require("cors");
const fs = require("fs");
const app = express();
const port = 5000;
// middleware
app.use(cores());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
