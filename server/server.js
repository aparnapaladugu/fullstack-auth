// Import the Express library so we can build a web server
const express = require("express");

// Allows our React frontend to communicate with the backend
const cors = require("cors");

// Node's built-in File System module.
// We use it to read and write users.json.
const fs = require("fs");

// Node's built-in Path module.
// We use it to create a reliable path to users.json.
const path = require("path");

// Creates our Express application
const app = express();

// Server port
const port = 5000;

// -------------------------
// Middleware
// -------------------------

// Allows requests from our React frontend
app.use(cors());

// Converts incoming JSON into a JavaScript object
// so that we can access the data using req.body
app.use(express.json());

// -------------------------
// Users file
// -------------------------

// Creates the full path to users.json
const usersFilePath = path.join(__dirname, "users.json");

// -------------------------
// Helper function
// -------------------------

// Reads users from users.json
function getUsers() {
  const data = fs.readFileSync(usersFilePath, "utf-8");

  return JSON.parse(data);
}

// -------------------------
// Home route
// -------------------------

app.get("/", (req, res) => {
  res.send("Server is running, Hello from backend");
});

// -------------------------
// SIGNUP
// -------------------------

app.post("/signup", (req, res) => {
  console.log("Signup API called");

  // Make sure request body exists
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({
      success: false,
      message: "Invalid request body",
    });
  }

  // -------------------------
  // Check extra fields
  // -------------------------

  const allowedFields = ["name", "email", "password", "confirmPassword"];

  const receivedFields = Object.keys(req.body);

  const extraFields = receivedFields.filter((field) => !allowedFields.includes(field));

  if (extraFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Unexpected field(s): ${extraFields.join(", ")}`,
    });
  }

  // -------------------------
  // Get values
  // -------------------------

  let { name, email, password, confirmPassword } = req.body;

  // -------------------------
  // Check required fields
  // -------------------------

  if (!name && !email && !password && !confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Name, email, password and confirm password are required",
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

  if (!password) {
    return res.status(400).json({
      success: false,
      message: "Password is required",
    });
  }

  if (!confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Confirm password is required",
    });
  }

  // -------------------------
  // Trim values
  // -------------------------

  name = name.trim();
  email = email.trim().toLowerCase();

  // -------------------------
  // Name validation
  // -------------------------

  if (name.length < 3) {
    return res.status(400).json({
      success: false,
      message: "Name must be at least 3 characters",
    });
  }

  // Name should contain only letters and spaces
  const nameRegex = /^[A-Za-z ]+$/;

  if (!nameRegex.test(name)) {
    return res.status(400).json({
      success: false,
      message: "Name can contain only letters and spaces",
    });
  }

  // -------------------------
  // Email validation
  // -------------------------

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  // -------------------------
  // Password validation
  // -------------------------

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters",
    });
  }

  // -------------------------
  // Confirm password
  // -------------------------

  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match",
    });
  }

  // -------------------------
  // Read users
  // -------------------------

  const users = getUsers();

  // -------------------------
  // Check existing email
  // -------------------------

  const userExists = users.find((user) => user.email === email);

  if (userExists) {
    return res.status(409).json({
      success: false,
      message: "User already exists",
    });
  }

  // -------------------------
  // Create new user
  // -------------------------

  const newUser = {
    name,
    email,
    password,
  };

  // Add user to array
  users.push(newUser);

  // Save users
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

  console.log("Users:", users);

  // -------------------------
  // Signup response
  // -------------------------

  return res.status(201).json({
    success: true,
    message: "User signed up successfully",
  });
});

// -------------------------
// LOGIN
// -------------------------

app.post("/login", (req, res) => {
  console.log("Login API called");

  // -------------------------
  // Check request body
  // -------------------------

  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({
      success: false,
      message: "Invalid request body",
    });
  }

  // -------------------------
  // Check extra fields
  // -------------------------

  const allowedFields = ["email", "password"];

  const receivedFields = Object.keys(req.body);

  const extraFields = receivedFields.filter((field) => !allowedFields.includes(field));

  if (extraFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Unexpected field(s): ${extraFields.join(", ")}`,
    });
  }

  // -------------------------
  // Get values
  // -------------------------

  let { email, password } = req.body;

  // -------------------------
  // Required fields
  // -------------------------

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

  // -------------------------
  // Clean email
  // -------------------------

  email = email.trim().toLowerCase();

  // -------------------------
  // Email validation
  // -------------------------

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format",
    });
  }

  // -------------------------
  // Read users
  // -------------------------

  const users = getUsers();

  // -------------------------
  // Find user by email
  // -------------------------

  const user = users.find((user) => user.email === email);

  // -------------------------
  // User not found
  // -------------------------

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  // -------------------------
  // Check password
  // -------------------------

  if (user.password !== password) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  // -------------------------
  // Login success
  // -------------------------

  console.log("Login successful:", email);

  return res.status(200).json({
    success: true,
    message: "Login successful",
    user: {
      name: user.name,
      email: user.email,
    },
  });
});

// -------------------------
// Start server
// -------------------------

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// // this import the express library so we can build a web server
// const express = require("express");
// // which allows the react app to communicate with backend(without it browser bloks the request)
// const cors = require("cors");

// const fs = require("fs");
// // this creates express application(we can think of it as the main object that controls our server)
// // everything starts from app
// const app = express();
// // this tells the server to listen onport 5000
// const port = 5000;
// // middleware
// app.use(cors()); // allows requests from react frontend
// app.use(express.json()); // converts incoming JSON into a javascript object so we can access it through req.body
// // when someone visits (any request)
// app.get("/", (req, res) => {
//   res.send("Server is running, Hello from backend");
// });

// app.post("/signup", (req, res) => {
//   console.log("signup api called");
//   const { name, email, password } = req.body;
//   if (!name && !email && !password) {
//     return res.status(400).json({
//       success: false,
//       message: "Name, email and password are required",
//     });
//   }
//   if (!name) {
//     return res.status(400).json({
//       success: false,
//       message: "Name is required",
//     });
//   }
//   if (!email) {
//     return res.status(400).json({
//       success: false,
//       message: "Email is required",
//     });
//   }
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) {
//     return res.status(400).json({
//       success: false,
//       message: "Invalid email format",
//     });
//   }
//   if (!password) {
//     return res.status(400).json({
//       success: false,
//       message: "Password is required",
//     });
//   }
//   const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
//   const userExists = users.find((user) => user.email === email);
//   if (userExists) {
//     return res.status(400).json({
//       success: false,
//       message: "User already exists",
//     });
//   }
//   const newUser = {
//     name,
//     email,
//     password,
//   };
//   users.push(newUser);
//   fs.writeFileSync("users.json", JSON.stringify(users));

//   console.log(users, "users");
//   res.json({
//     success: true,
//     message: "User signed up successfully",
//   });
// });

// app.post("/login", (req, res) => {
//   const { email, password } = req.body;
//   if (!email && !password) {
//     return res.status(400).json({
//       success: false,
//       message: "Email and password are required",
//     });
//   }
//   if (!email) {
//     return res.status(400).json({
//       success: false,
//       message: "Email is required",
//     });
//   }
//   if (!password) {
//     return res.status(400).json({
//       success: false,
//       message: "Password is required",
//     });
//   }
//   // to read the users.json file and parse it into a javascript object
//   const users = JSON.parse(fs.readFileSync("users.json", "utf-8"));
//   // fing by user by email and password
//   const user = users.find((user) => user.email === email && user.password === password);
//   if (!user) {
//     return res.status(401).json({
//       success: false,
//       message: "User not found",
//     });
//   }
//   //login success
//   if (user.password !== password) {
//     return res.status(401).json({
//       success: false,
//       message: "Incorrect password",
//     });
//   }

//   console.log(req.body);
//   res.json({
//     success: true,
//     message: "Login successful",
//   });
// });

// // this starts the server and keeps it for listening incoming requests
// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });
