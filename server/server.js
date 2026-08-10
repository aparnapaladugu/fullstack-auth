// this import the express library so we can build a web server
const express = require("express");
// which allows the react app to communicate with backend(without it browser bloks the request)
const cors = require("cors");

const fs = require("fs");
// this creates express application(we can think of it as the main object that controls our server)
// everything starts from app
const app = express();
// this tells the server to listen onport 5000
const port = 5000;
// middleware
app.use(cors()); // allows requests from react frontend
app.use(express.json()); // converts incoming JSON into a javascript object so we can access it through req.body
// when someone visits (any request)
app.get("/", (req, res) => {
  res.send("Server is running, Hello from backend");
});

app.post("/signup", (req, res) => {
  console.log("signup api called");
  console.log(req.body);
  res.json({
    success: true,
    message: "Signup api working",
  });
});

app.post("/login", (req, res) => {
  console.log("login api called");
  const { email, password } = req.body;
  if (!email && !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }
  if (!email) {
    return res.status(400).json({
      suucess: false,
      message: "Email is required",
    });
  }
  if (!password) {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }
  // to read the users.json file and parse it into a javascript object
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  // fing by user by email and password
  const user = users.find((user) => user.email === email && user.password === password);
  if (!user) {
    return res.status(401).json({
      suucess: false,
      message: "USer not found",
    });
  }
  //login success
  if (user.password !== password) {
    return res.status(401).json({
      success: false,
      message: "Incorrect password",
    });
  }

  console.log(req.body);
  res.json({
    success: true,
    message: "Login successful",
  });
});

// this starts the server and keeps it for listening incoming requests
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
