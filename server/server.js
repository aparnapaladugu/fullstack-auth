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
  const { name, email, password } = req.body;
  if (!name && !email && !password) {
    return res.status(400).json({
      success: false,
      message: "Name, email and password are required",
    });
  }
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }
  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Email is required",
    });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }
  if (!password) {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }
  const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
  const userExists = users.find((user) => user.email === email);
  if (userExists) {
    return res.status(400).json({
      success: false,
      message: "User already exists",
    });
  }
  const newUser = {
    name,
    email,
    password,
  };
  users.push(newUser);
  fs.writeFileSync("users.json", JSON.stringify(users));

  console.log(users, "users");
  res.json({
    success: true,
    message: "User signed up successfully",
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email && !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }
  if (!email) {
    return res.status(400).json({
      success: false,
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
      success: false,
      message: "User not found",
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
